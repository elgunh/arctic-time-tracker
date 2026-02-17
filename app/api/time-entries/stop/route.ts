import { NextRequest, NextResponse } from "next/server";
import { timeEntryService } from "@/lib/services/timeEntryService";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.entryId) return NextResponse.json({ error: "entryId is required" }, { status: 400 });
    const entry = await timeEntryService.stopTimer(body.entryId);
    return NextResponse.json(entry);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to stop timer";
    console.error("POST /api/time-entries/stop error:", error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
