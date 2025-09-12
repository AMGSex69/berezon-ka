import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, TrendingUp, Users, DollarSign, Clock } from "lucide-react"

const mockRecommendations = [
  {
    id: 1,
    title: "Повысьте цены на 15%",
    description: "Ваши цены ниже рыночных. Повышение поможет достичь цели по доходу.",
    impact: "high",
    category: "pricing",
    icon: DollarSign,
  },
  {
    id: 2,
    title: "Добавьте 2 рабочих дня",
    description: "У вас есть свободные вторники и четверги. Работа в эти дни увеличит доход на 40%.",
    impact: "high",
    category: "schedule",
    icon: Clock,
  },
  {
    id: 3,
    title: "Запустите реферальную программу",
    description: "Предложите скидку за приведенного клиента. Это поможет привлечь 3-5 новых клиентов.",
    impact: "medium",
    category: "marketing",
    icon: Users,
  },
  {
    id: 4,
    title: "Создайте пакетные предложения",
    description: "Объедините услуги в пакеты со скидкой. Увеличит средний чек на 25%.",
    impact: "medium",
    category: "services",
    icon: TrendingUp,
  },
]

export function GrowthRecommendations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-accent" />
          Рекомендации для роста
        </CardTitle>
        <p className="text-sm text-muted-foreground">Персональные советы для увеличения дохода</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockRecommendations.map((rec) => {
          const Icon = rec.icon

          return (
            <div key={rec.id} className="p-4 border rounded-lg bg-card space-y-3">
              <div className="flex items-start gap-3">
                <Icon className="h-5 w-5 text-accent mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm text-foreground">{rec.title}</h3>
                    <Badge
                      variant={rec.impact === "high" ? "default" : "secondary"}
                      className={rec.impact === "high" ? "bg-accent text-accent-foreground" : ""}
                    >
                      {rec.impact === "high" ? "Высокий эффект" : "Средний эффект"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{rec.description}</p>
                </div>
              </div>

              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Применить рекомендацию
              </Button>
            </div>
          )
        })}

        <div className="pt-4 border-t">
          <Button variant="ghost" className="w-full text-accent">
            Показать все рекомендации
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
