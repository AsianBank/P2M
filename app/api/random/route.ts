import { NextRequest, NextResponse } from "next/server";
import { matchmaker } from "@/lib/matchmaker";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const { username } = await request.json().catch(() => ({ username: "" }));
  if (!username || typeof username !== "string" || username.trim().length < 2) {
    return NextResponse.json({ error: "Username is required" }, { status: 400 });
  }

  const result = matchmaker.requestMatch(username);

  return NextResponse.json(result, {
    status: result.status === "matched" ? 200 : 202
  });
}

export async function GET(request: NextRequest) {
  const ticketId = request.nextUrl.searchParams.get("ticketId");
  if (!ticketId) {
    return NextResponse.json({ error: "ticketId is required" }, { status: 400 });
  }

  const result = matchmaker.poll(ticketId);
  return NextResponse.json(result, {
    status: result.status === "matched" ? 200 : 202
  });
}

export async function DELETE(request: NextRequest) {
  const ticketId = request.nextUrl.searchParams.get("ticketId");
  if (!ticketId) {
    return NextResponse.json({ error: "ticketId is required" }, { status: 400 });
  }

  matchmaker.cancel(ticketId);
  return NextResponse.json({ success: true });
}
