"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, TrendingDown, TrendingUp, DollarSign, Calendar, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function CashFlowForecast() {
  // Mock данные - в реальном приложении будут из API
  const forecast = {
    currentBalance: 125000,
    expectedIncome: 180000, // Ожидаемые доходы по записям
    expectedExpenses: 45000, // Налоги + регулярные платежи
    netFlow: 135000, // currentBalance + expectedIncome - expectedExpenses
    riskLevel: "low", // low, medium, high
    daysToRisk: null, // Дни до кассового разрыва (если есть риск)
    recommendations: [
      {
        type: "advance",
        text: "Запросить аванс у 2 клиентов",
        amount: 25000,
      },
    ],
  }

  const getRiskConfig = (level: string) => {
    switch (level) {
      case "high":
        return {
          color: "text-red-700",
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
          badgeVariant: "destructive" as const,
          icon: AlertTriangle,
          iconColor: "text-red-600 bg-red-100",
          status: "Высокий риск",
          description: "Возможен кассовый разрыв",
        }
      case "medium":
        return {
          color: "text-orange-700",
          bgColor: "bg-orange-50",
          borderColor: "border-orange-200",
          badgeVariant: "secondary" as const,
          icon: TrendingDown,
          iconColor: "text-orange-600 bg-orange-100",
          status: "Средний риск",
          description: "Следите за балансом",
        }
      case "low":
        return {
          color: "text-green-700",
          bgColor: "bg-green-50",
          borderColor: "border-green-200",
          badgeVariant: "outline" as const,
          icon: TrendingUp,
          iconColor: "text-green-600 bg-green-100",
          status: "Низкий риск",
          description: "Финансы под контролем",
        }
      default:
        return {
          color: "text-gray-700",
          bgColor: "bg-gray-50",
          borderColor: "border-gray-200",
          badgeVariant: "outline" as const,
          icon: DollarSign,
          iconColor: "text-gray-600 bg-gray-100",
          status: "Неизвестно",
          description: "Недостаточно данных",
        }
    }
  }

  const riskConfig = getRiskConfig(forecast.riskLevel)
  const RiskIcon = riskConfig.icon

  const handleRecommendationAction = (type: string) => {
    switch (type) {
      case "advance":
        console.log("[v0] Opening advance request flow")
        // Переход к запросу авансов
        break
      case "payment":
        console.log("[v0] Opening payment postponement")
        // Переход к переносу платежей
        break
      case "income":
        console.log("[v0] Opening income addition")
        // Переход к добавлению дохода
        break
    }
  }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
      <Card className={`${riskConfig.bgColor} ${riskConfig.borderColor} h-[400px] flex flex-col`}>
        <CardHeader className="pb-3 flex-shrink-0">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Прогноз кассового разрыва
            </CardTitle>
            <Badge variant={riskConfig.badgeVariant} className="text-xs">
              {riskConfig.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col space-y-3">
          {/* Основной индикатор риска */}
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${riskConfig.iconColor}`}>
              <RiskIcon className="h-4 w-4" />
            </div>
            <div>
              <p className={`font-semibold text-sm ${riskConfig.color}`}>{riskConfig.status}</p>
              <p className="text-xs text-muted-foreground">{riskConfig.description}</p>
            </div>
          </div>

          {/* Финансовая сводка */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="space-y-1">
              <p className="text-muted-foreground">Текущий баланс</p>
              <p className="font-semibold">{forecast.currentBalance.toLocaleString()} ₽</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">Ожидаемые доходы</p>
              <p className="font-semibold text-green-600">+{forecast.expectedIncome.toLocaleString()} ₽</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">Предстоящие расходы</p>
              <p className="font-semibold text-red-600">-{forecast.expectedExpenses.toLocaleString()} ₽</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">Прогнозный баланс</p>
              <p className={`font-semibold ${forecast.netFlow > 0 ? "text-green-600" : "text-red-600"}`}>
                {forecast.netFlow.toLocaleString()} ₽
              </p>
            </div>
          </div>

          {/* Рекомендации */}
          <div className="flex-1 flex flex-col justify-end">
            {forecast.recommendations.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Рекомендации:</p>
                {forecast.recommendations.map((rec, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full justify-between text-xs bg-white/50"
                    onClick={() => handleRecommendationAction(rec.type)}
                  >
                    <span>{rec.text}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-green-600">+{rec.amount.toLocaleString()} ₽</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {/* Дополнительная информация */}
            <div className="pt-2 border-t border-white/30 mt-2">
              <p className="text-xs text-muted-foreground">
                Прогноз на основе записей в календаре и регулярных платежей
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
