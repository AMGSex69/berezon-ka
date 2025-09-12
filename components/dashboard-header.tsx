import { Button } from "@/components/ui/button"
import { Calendar, Plus, Settings, BarChart3 } from "lucide-react"
import Link from "next/link"
import { IncomeModal } from "./income-modal"

export function DashboardHeader() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-balance">
          Добро пожаловать в Berezon'ka
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">Сделай из хобби дело жизни</p>
      </div>

      <div className="flex items-center gap-3">
        <Link href="/calendar">
          <Button
            variant="outline"
            size="sm"
            className="border-border hover:bg-muted hover:border-primary/30 transition-all duration-200 bg-background text-foreground"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Календарь
          </Button>
        </Link>
        <Link href="/analytics">
          <Button
            variant="outline"
            size="sm"
            className="border-border hover:bg-muted hover:border-primary/30 transition-all duration-200 bg-background text-foreground"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Аналитика
          </Button>
        </Link>
        <IncomeModal
          trigger={
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 shadow-banking hover:shadow-lg transition-all duration-200 text-primary-foreground border-0"
            >
              <Plus className="h-4 w-4 mr-2" />
              Добавить доход
            </Button>
          }
        />
        <Button variant="ghost" size="sm" className="hover:bg-muted transition-all duration-200 text-muted-foreground">
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
