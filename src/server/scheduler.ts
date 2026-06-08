import { checkAndGenerateReminders } from "@/lib/reminders"
import { processSummaryQueue } from "@/lib/ai-summary"
import { prisma } from "@/lib/prisma"

let initialized = false

export function startScheduler() {
  if (initialized) return
  initialized = true

  if (typeof globalThis.setInterval === "undefined") return

  // Check reminders every 6 hours
  globalThis.setInterval(async () => {
    try {
      const users = await prisma.bilibiliAccount.findMany({
        select: { userId: true },
      })
      for (const u of users) {
        await checkAndGenerateReminders(u.userId)
      }
    } catch {
      // silent
    }
  }, 6 * 60 * 60 * 1000)

  // Process summary queue every 2 minutes
  globalThis.setInterval(async () => {
    try {
      await processSummaryQueue()
    } catch {
      // silent
    }
  }, 2 * 60 * 1000)
}
