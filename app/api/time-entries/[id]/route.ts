import { NextRequest, NextResponse } from "next/server";
import { timeEntryService } from "@/lib/services/timeEntryService";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const entry = await timeEntryService.updateEntry(id, body);
    return NextResponse.json(entry);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update entry";
    console.error("PUT /api/time-entries/[id] error:", error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await timeEntryService.deleteEntry(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/time-entries/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete entry" }, { status: 500 });
  }
}
