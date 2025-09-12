import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Calendar, Calculator, BarChart3 } from "lucide-react"
import { BookingModal } from "./booking-modal"
import { IncomeModal } from "./income-modal"
import Link from "next/link"

export function QuickActions() {
  return (
    <Card className="bg-white border border-secondary/20 shadow-card-modern h-[400px] flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">Быстрые действия</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="grid grid-cols-2 gap-3 flex-1">
          <IncomeModal
            trigger={
              <Button
                variant="outline"
                className="h-full flex flex-col items-center justify-center gap-2 bg-secondary/10 border-secondary/30 hover:bg-secondary/20 hover:border-secondary/50 hover:shadow-md transition-all duration-200 rounded-xl text-foreground hover:text-foreground"
              >
                <div className="p-2 bg-secondary/20 rounded-full">
                  <Plus className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-center">Добавить доход</span>
              </Button>
            }
          />

          <BookingModal
            trigger={
              <Button
                variant="outline"
                className="h-full flex flex-col items-center justify-center gap-2 bg-secondary/10 border-secondary/30 hover:bg-secondary/20 hover:border-secondary/50 hover:shadow-md transition-all duration-200 rounded-xl text-foreground hover:text-foreground"
              >
                <div className="p-2 bg-secondary/30 rounded-full">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-center">Записать клиента</span>
              </Button>
            }
          />

          <Link href="/analytics" className="h-full">
            <Button
              variant="outline"
              className="h-full w-full flex flex-col items-center justify-center gap-2 bg-secondary/10 border-secondary/30 hover:bg-secondary/20 hover:border-secondary/50 hover:shadow-md transition-all duration-200 rounded-xl text-foreground hover:text-foreground"
            >
              <div className="p-2 bg-secondary/20 rounded-full">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-center">Аналитика</span>
            </Button>
          </Link>

          <Link href="/taxes" className="h-full">
            <Button
              variant="outline"
              className="h-full w-full flex flex-col items-center justify-center gap-2 bg-secondary/10 border-secondary/30 hover:bg-secondary/20 hover:border-secondary/50 hover:shadow-md transition-all duration-200 rounded-xl text-foreground hover:text-foreground"
            >
              <div className="p-2 bg-secondary/20 rounded-full">
                <Calculator className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-center">Рассчитать налог</span>
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
