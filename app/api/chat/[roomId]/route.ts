import { NextRequest, NextResponse } from "next/server";
import { matchmaker } from "@/lib/matchmaker";

export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  { params }: { params: { roomId: string } }
) {
  const room = matchmaker.getRoom(params.roomId);
  if (!room) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 });
  }

  return NextResponse.json({
    roomId: room.id,
    participants: room.participants,
    messages: room.messages
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: { roomId: string } }
) {
  const { sender, message } = await request.json().catch(() => ({ sender: "", message: "" }));

  if (!sender || typeof sender !== "string" || !message || typeof message !== "string") {
    return NextResponse.json({ error: "sender and message are required" }, { status: 400 });
  }

  const trimmedSender = sender.trim();
  const trimmedMessage = message.trim();

  if (trimmedSender.length < 2 || trimmedMessage.length === 0) {
    return NextResponse.json({ error: "sender and message are required" }, { status: 400 });
  }

  const result = matchmaker.sendMessage(params.roomId, trimmedSender, trimmedMessage);
  if (!result.success) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(result.message, { status: 201 });
}
