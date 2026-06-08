import { processSummaryQueue } from "@/lib/ai-summary"
import { NextResponse } from "next/server"

export async function POST() {
  const result = await processSummaryQueue()
  return NextResponse.json({ processed: !!result })
}
