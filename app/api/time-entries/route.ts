import { NextRequest, NextResponse } from "next/server";
import { timeEntryService } from "@/lib/services/timeEntryService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    if (!date) return NextResponse.json({ error: "date query parameter is required (YYYY-MM-DD)" }, { status: 400 });
    const entries = await timeEntryService.getByDate(date);
    return NextResponse.json(entries);
  } catch (error) {
    console.error("GET /api/time-entries error:", error);
    return NextResponse.json({ error: "Failed to fetch time entries" }, { status: 500 });
  }
}
