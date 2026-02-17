import { NextRequest, NextResponse } from "next/server";
import { taskNameRepo } from "@/lib/repositories/taskNameRepo";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";
    const suggestions = await taskNameRepo.searchDistinct(q, 10);
    return NextResponse.json(suggestions);
  } catch (error) {
    console.error("GET /api/task-names error:", error);
    return NextResponse.json({ error: "Failed to fetch task name suggestions" }, { status: 500 });
  }
}
