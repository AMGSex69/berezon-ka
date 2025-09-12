import { Button } from "@/components/ui/button"
import { ArrowLeft, Settings, Plus } from "lucide-react"
import Link from "next/link"
import { BookingModal } from "./booking-modal"

export function CalendarHeader() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Назад к дашборду
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground text-balance">Календарь записей</h1>
          <p className="text-muted-foreground mt-1">Управляйте расписанием и записями клиентов</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4 mr-2" />
          Настройки
        </Button>
        <BookingModal
          trigger={
            <Button size="sm" className="bg-accent hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-2" />
              Записать клиента
            </Button>
          }
        />
      </div>
    </header>
  )
}
