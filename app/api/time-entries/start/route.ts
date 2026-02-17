import { NextRequest, NextResponse } from "next/server";
import { timeEntryService } from "@/lib/services/timeEntryService";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const entry = await timeEntryService.startTimer(body);
    return NextResponse.json(entry, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to start timer";
    console.error("POST /api/time-entries/start error:", error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
