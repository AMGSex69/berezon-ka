import { UnifiedHeader } from "@/components/unified-header"
import { CalendarHeader } from "@/components/calendar-header"
import { WorkingDaysSettings } from "@/components/working-days-settings"
import { MonthlyCalendar } from "@/components/monthly-calendar"
import { TimeSlots } from "@/components/time-slots"

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-background">
      <UnifiedHeader variant="dashboard" />
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <CalendarHeader />

        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          <div className="lg:col-span-2">
            <MonthlyCalendar />
          </div>
          <div className="space-y-6">
            <WorkingDaysSettings />
            <TimeSlots />
          </div>
        </div>
      </div>
    </div>
  )
}
