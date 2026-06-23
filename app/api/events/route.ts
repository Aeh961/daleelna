import { NextResponse } from "next/server";
import { directoryItems } from "@/lib/sample-data";

export async function GET() {
  return NextResponse.json({
    count: directoryItems.filter((item) => item.kind === "event").length,
    events: directoryItems.filter((item) => item.kind === "event")
  });
}
