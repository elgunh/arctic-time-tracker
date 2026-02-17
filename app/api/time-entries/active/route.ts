import { NextResponse } from "next/server";
import { timeEntryService } from "@/lib/services/timeEntryService";

export async function GET() {
  try {
    const active = await timeEntryService.getActive();
    return NextResponse.json(active);
  } catch (error) {
    console.error("GET /api/time-entries/active error:", error);
    return NextResponse.json({ error: "Failed to fetch active entry" }, { status: 500 });
  }
}
