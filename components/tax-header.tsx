import { Button } from "@/components/ui/button"
import { ArrowLeft, Calculator, FileText, CreditCard } from "lucide-react"
import Link from "next/link"

export function TaxHeader() {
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
          <h1 className="text-3xl font-bold text-foreground text-balance">Налоговый калькулятор</h1>
          <p className="text-muted-foreground mt-1">Расчет и управление налогами НПД</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <FileText className="h-4 w-4 mr-2" />
          Отчеты
        </Button>
        <Button variant="outline" size="sm">
          <Calculator className="h-4 w-4 mr-2" />
          Калькулятор
        </Button>
        <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <CreditCard className="h-4 w-4 mr-2" />
          Оплатить налог
        </Button>
      </div>
    </header>
  )
}
