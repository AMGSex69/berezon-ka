"use client"

import { motion } from "framer-motion"
import { AlertCircle, Target, Zap, Calendar, DollarSign, Users, Clock, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function SmartInsights() {
  const insights = [
    {
      icon: Calendar,
      title: "3 свободных слота на неделе",
      description: "Понедельник 14:00, Среда 16:00, Пятница 10:00. Потенциальный доход: 37,500 ₽",
      type: "opportunity",
      priority: "high",
      action: "Разослать предложение",
      actionType: "marketing",
      data: { freeSlots: 3, potentialRevenue: 37500 },
    },
    {
      icon: AlertCircle,
      title: "НПД к доплате: 3,417 ₽",
      description: "Крайний срок: 25 декабря (через 5 дней). Текущий доход: 85,430 ₽ из 200,000 ₽ лимита",
      type: "urgent",
      priority: "high",
      action: "Оплатить налог",
      actionType: "tax",
      data: { amount: 3417, daysLeft: 5, currentIncome: 85430, limit: 200000 },
    },
    {
      icon: DollarSign,
      title: "Кассовый разрыв через 2 недели",
      description: "Ожидаемые расходы: 45,000 ₽, доходы: 38,000 ₽. Дефицит: 7,000 ₽",
      type: "warning",
      priority: "medium",
      action: "Запросить авансы",
      actionType: "finance",
      data: { deficit: 7000, expectedExpenses: 45000, expectedIncome: 38000 },
    },
    {
      icon: Users,
      title: "Средний чек ниже на 18%",
      description: "Текущий: 12,500 ₽, среднее по нише: 15,200 ₽. Потеря дохода: ~2,700 ₽ за клиента",
      type: "improvement",
      priority: "medium",
      action: "Пересмотреть цены",
      actionType: "pricing",
      data: { currentCheck: 12500, nicheAverage: 15200, lossPerClient: 2700 },
    },
    {
      icon: Target,
      title: "До цели месяца: 47,500 ₽",
      description: "Выполнено 76% (152,500 ₽ из 200,000 ₽). При текущем темпе цель будет достигнута 28 декабря",
      type: "progress",
      priority: "low",
      action: "Добавить доход",
      actionType: "income",
      data: { remaining: 47500, completed: 76, current: 152500, target: 200000 },
    },
    {
      icon: Clock,
      title: "Загрузка всего 76%",
      description: "Можете принять еще 6 клиентов в месяц. Потенциальный доход: +75,000 ₽",
      type: "opportunity",
      priority: "medium",
      action: "Увеличить загрузку",
      actionType: "capacity",
      data: { currentLoad: 76, additionalClients: 6, potentialRevenue: 75000 },
    },
  ]

  const getInsightStyles = (type: string, priority: string) => {
    const baseStyles = "relative overflow-hidden transition-all duration-200 hover:shadow-md"

    switch (type) {
      case "urgent":
        return `${baseStyles} border-red-200 bg-red-50/50 hover:border-red-300`
      case "warning":
        return `${baseStyles} border-orange-200 bg-orange-50/50 hover:border-orange-300`
      case "opportunity":
        return `${baseStyles} border-green-200 bg-green-50/50 hover:border-green-300`
      case "improvement":
        return `${baseStyles} border-blue-200 bg-blue-50/50 hover:border-blue-300`
      case "progress":
        return `${baseStyles} border-purple-200 bg-purple-50/50 hover:border-purple-300`
      default:
        return `${baseStyles} border-gray-200 bg-gray-50/50 hover:border-gray-300`
    }
  }

  const getIconColor = (type: string) => {
    switch (type) {
      case "urgent":
        return "text-red-600 bg-red-100"
      case "warning":
        return "text-orange-600 bg-orange-100"
      case "opportunity":
        return "text-green-600 bg-green-100"
      case "improvement":
        return "text-blue-600 bg-blue-100"
      case "progress":
        return "text-purple-600 bg-purple-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return { text: "Высокий", variant: "destructive" as const }
      case "medium":
        return { text: "Средний", variant: "secondary" as const }
      case "low":
        return { text: "Низкий", variant: "outline" as const }
      default:
        return { text: "Обычный", variant: "outline" as const }
    }
  }

  const handleAction = (actionType: string, data: any) => {
    switch (actionType) {
      case "marketing":
        console.log("[v0] Opening marketing campaign for free slots:", data)
        // Здесь будет переход к созданию рассылки
        break
      case "tax":
        console.log("[v0] Opening tax payment:", data)
        // Здесь будет переход к оплате налогов
        break
      case "finance":
        console.log("[v0] Opening finance management:", data)
        // Здесь будет переход к управлению финансами
        break
      case "pricing":
        console.log("[v0] Opening pricing settings:", data)
        // Здесь будет переход к настройке цен
        break
      case "income":
        console.log("[v0] Opening income addition:", data)
        // Здесь будет переход к добавлению дохода
        break
      case "capacity":
        console.log("[v0] Opening capacity management:", data)
        // Здесь будет переход к управлению загрузкой
        break
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Умные инсайты</h2>
        </div>
        <Badge variant="outline" className="text-xs">
          {insights.length} рекомендаций
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {insights.map((insight, index) => {
          const priorityBadge = getPriorityBadge(insight.priority)

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className={getInsightStyles(insight.type, insight.priority)}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Заголовок с иконкой и приоритетом */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-lg ${getIconColor(insight.type)}`}>
                          <insight.icon className="h-4 w-4" />
                        </div>
                        <Badge variant={priorityBadge.variant} className="text-xs">
                          {priorityBadge.text}
                        </Badge>
                      </div>
                    </div>

                    {/* Основной контент */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-sm leading-tight">{insight.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
                    </div>

                    {/* Кнопка действия */}
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full justify-between text-xs bg-transparent"
                      onClick={() => handleAction(insight.actionType, insight.data)}
                    >
                      {insight.action}
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
