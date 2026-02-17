import { NextRequest, NextResponse } from "next/server";
import { reportService } from "@/lib/services/reportService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode") as "day" | "week" | "month";
    const date = searchParams.get("date");
    if (!mode || !["day", "week", "month"].includes(mode)) {
      return NextResponse.json({ error: "mode must be day, week, or month" }, { status: 400 });
    }
    if (!date) return NextResponse.json({ error: "date query parameter is required (YYYY-MM-DD)" }, { status: 400 });
    const csv = await reportService.generateCSV(mode, date);
    const filename = `time-tracker-report-${mode}-${date}.csv`;
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("GET /api/reports/csv error:", error);
    return NextResponse.json({ error: "Failed to generate CSV report" }, { status: 500 });
  }
}
