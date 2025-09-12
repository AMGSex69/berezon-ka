import { Button } from "@/components/ui/button"
import { ArrowLeft, Search, Filter } from "lucide-react"
import Link from "next/link"
import { BookingModal } from "./booking-modal"

export function ClientsHeader() {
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
          <h1 className="text-3xl font-bold text-foreground text-balance">База клиентов</h1>
          <p className="text-muted-foreground mt-1">Управление клиентами и записями</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <Search className="h-4 w-4 mr-2" />
          Поиск
        </Button>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Фильтр
        </Button>
        <BookingModal
          trigger={
            <Button size="sm" className="bg-accent hover:bg-accent/90">
              Новый клиент
            </Button>
          }
        />
      </div>
    </header>
  )
}
