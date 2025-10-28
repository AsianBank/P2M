import { randomUUID } from "crypto";

export type ChatMessage = {
  id: string;
  sender: string;
  body: string;
  sentAt: number;
};

export type Room = {
  id: string;
  participants: string[];
  createdAt: number;
  messages: ChatMessage[];
};

export type MatchTicket = {
  ticketId: string;
  username: string;
  requestedAt: number;
  roomId?: string;
  partner?: string;
};

type MatchResponse =
  | { status: "waiting"; ticketId: string }
  | { status: "matched"; ticketId: string; roomId: string; partner: string };

type PollResponse =
  | { status: "waiting" }
  | { status: "matched"; roomId: string; partner: string };

type SendMessageResult =
  | { success: true; message: ChatMessage }
  | { success: false; error: string };

const QUEUE_TIMEOUT_MS = 1000 * 60 * 5; // 5 minutes
const ROOM_TIMEOUT_MS = 1000 * 60 * 60 * 2; // 2 hours

class Matchmaker {
  private queue: string[] = [];
  private tickets: Map<string, MatchTicket> = new Map();
  private rooms: Map<string, Room> = new Map();

  requestMatch(username: string): MatchResponse {
    this.purge();
    const normalized = username.trim();

    const existingTicket = Array.from(this.tickets.values()).find(
      (ticket) => ticket.username === normalized
    );

    if (existingTicket) {
      if (existingTicket.roomId && existingTicket.partner) {
        return {
          status: "matched",
          ticketId: existingTicket.ticketId,
          roomId: existingTicket.roomId,
          partner: existingTicket.partner
        };
      }
      return { status: "waiting", ticketId: existingTicket.ticketId };
    }

    const ticketId = randomUUID();
    const ticket: MatchTicket = {
      ticketId,
      username: normalized,
      requestedAt: Date.now()
    };

    this.tickets.set(ticketId, ticket);

    if (this.queue.length === 0) {
      this.queue.push(ticketId);
      return { status: "waiting", ticketId };
    }

    const partnerId = this.queue.shift();
    if (!partnerId) {
      this.queue.push(ticketId);
      return { status: "waiting", ticketId };
    }

    const partnerTicket = this.tickets.get(partnerId);
    if (!partnerTicket) {
      return this.requestMatch(normalized);
    }

    const roomId = randomUUID();
    const room: Room = {
      id: roomId,
      participants: [partnerTicket.username, normalized],
      createdAt: Date.now(),
      messages: []
    };
    this.rooms.set(roomId, room);

    partnerTicket.roomId = roomId;
    partnerTicket.partner = normalized;
    this.tickets.set(partnerId, partnerTicket);

    ticket.roomId = roomId;
    ticket.partner = partnerTicket.username;
    this.tickets.set(ticketId, ticket);

    return { status: "matched", ticketId, roomId, partner: partnerTicket.username };
  }

  poll(ticketId: string): PollResponse {
    this.purge();
    const ticket = this.tickets.get(ticketId);
    if (!ticket) {
      return { status: "waiting" };
    }

    if (ticket.roomId && ticket.partner) {
      return { status: "matched", roomId: ticket.roomId, partner: ticket.partner };
    }

    return { status: "waiting" };
  }

  cancel(ticketId: string) {
    this.queue = this.queue.filter((id) => id !== ticketId);
    this.tickets.delete(ticketId);
  }

  sendMessage(roomId: string, sender: string, body: string): SendMessageResult {
    this.purge();
    const room = this.rooms.get(roomId);
    if (!room) {
      return { success: false, error: "Room not found" };
    }

    if (!room.participants.includes(sender)) {
      return { success: false, error: "Sender not part of this room" };
    }

    if (!body.length) {
      return { success: false, error: "Message cannot be empty" };
    }

    const message: ChatMessage = {
      id: randomUUID(),
      sender,
      body,
      sentAt: Date.now()
    };

    room.messages.push(message);
    return { success: true, message };
  }

  getRoom(roomId: string): Room | undefined {
    this.purge();
    return this.rooms.get(roomId);
  }

  private purge() {
    const now = Date.now();

    for (const [ticketId, ticket] of this.tickets.entries()) {
      const isWaiting = !ticket.roomId;
      if (isWaiting && now - ticket.requestedAt > QUEUE_TIMEOUT_MS) {
        this.tickets.delete(ticketId);
        this.queue = this.queue.filter((id) => id !== ticketId);
        continue;
      }

      if (!isWaiting && ticket.roomId && !this.rooms.has(ticket.roomId)) {
        this.tickets.delete(ticketId);
      }
    }

    for (const [roomId, room] of this.rooms.entries()) {
      if (now - room.createdAt > ROOM_TIMEOUT_MS) {
        this.rooms.delete(roomId);

        for (const [ticketId, ticket] of this.tickets.entries()) {
          if (ticket.roomId === roomId) {
            this.tickets.delete(ticketId);
          }
        }
      }
    }
  }
}

const globalStore = globalThis as unknown as { __matchmaker?: Matchmaker };

if (!globalStore.__matchmaker) {
  globalStore.__matchmaker = new Matchmaker();
}

export const matchmaker = globalStore.__matchmaker;
