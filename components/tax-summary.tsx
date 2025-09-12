import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Calendar, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"

// Mock tax data
const mockTaxData = {
  currentMonthIncome: 125000,
  currentMonthTax: 7500,
  taxLimit: 2400000, // Annual limit for NPD
  nextPaymentDate: "2024-01-25",
  daysUntilPayment: 10,
  yearlyIncome: 450000,
}

export function TaxSummary() {
  const taxProgress = (mockTaxData.yearlyIncome / mockTaxData.taxLimit) * 100
  const isNearLimit = taxProgress > 80

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Налоговая сводка</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Month */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">К доплате в январе</span>
            <Badge variant="outline" className="text-orange-600 border-orange-200">
              {mockTaxData.daysUntilPayment} дней
            </Badge>
          </div>
          <div className="text-2xl font-bold text-orange-600">
            {mockTaxData.currentMonthTax.toLocaleString("ru-RU")} ₽
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            Срок до {new Date(mockTaxData.nextPaymentDate).toLocaleDateString("ru-RU")}
          </div>
        </div>

        {/* Annual Limit Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Лимит НПД на год</span>
            {isNearLimit && <AlertTriangle className="h-4 w-4 text-orange-500" />}
          </div>
          <Progress value={taxProgress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{mockTaxData.yearlyIncome.toLocaleString("ru-RU")} ₽</span>
            <span>{mockTaxData.taxLimit.toLocaleString("ru-RU")} ₽</span>
          </div>
          <div className="text-xs text-muted-foreground">
            Осталось: {(mockTaxData.taxLimit - mockTaxData.yearlyIncome).toLocaleString("ru-RU")} ₽
          </div>
        </div>

        {/* Tax Rate Info */}
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">Ваши ставки НПД</span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Физические лица:</span>
              <span className="font-medium">4%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Юридические лица:</span>
              <span className="font-medium">6%</span>
            </div>
          </div>
        </div>

        {/* Warning if near limit */}
        {isNearLimit && (
          <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <div className="flex items-center gap-2 text-orange-800">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm font-medium">Внимание!</span>
            </div>
            <p className="text-xs text-orange-700 mt-1">Вы приближаетесь к лимиту НПД. Рассмотрите переход на ИП.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
