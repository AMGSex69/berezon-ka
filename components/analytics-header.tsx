import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Calendar, Filter } from "lucide-react"
import Link from "next/link"

export function AnalyticsHeader() {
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
          <h1 className="text-3xl font-bold text-foreground text-balance">Аналитика и прогресс</h1>
          <p className="text-muted-foreground mt-1">Отслеживайте рост вашего бизнеса</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <Calendar className="h-4 w-4 mr-2" />
          Период
        </Button>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Фильтры
        </Button>
        <Button size="sm" className="bg-accent hover:bg-accent/90">
          <Download className="h-4 w-4 mr-2" />
          Экспорт отчета
        </Button>
      </div>
    </header>
  )
}
