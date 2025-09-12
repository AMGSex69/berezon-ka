import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, Calendar, TrendingUp, Users } from "lucide-react"

const mockGoals = [
  {
    id: 1,
    title: "Месячный доход",
    target: 200000,
    current: 125000,
    unit: "₽",
    deadline: "31 января",
    status: "in-progress",
    icon: Target,
  },
  {
    id: 2,
    title: "Новые клиенты",
    target: 10,
    current: 6,
    unit: "чел",
    deadline: "31 января",
    status: "in-progress",
    icon: Users,
  },
  {
    id: 3,
    title: "Количество записей",
    target: 30,
    current: 23,
    unit: "записей",
    deadline: "31 января",
    status: "on-track",
    icon: Calendar,
  },
  {
    id: 4,
    title: "Средний чек",
    target: 15000,
    current: 12500,
    unit: "₽",
    deadline: "31 января",
    status: "behind",
    icon: TrendingUp,
  },
]

export function GoalsProgress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Прогресс по целям</CardTitle>
        <p className="text-sm text-muted-foreground">Отслеживание ключевых показателей на январь 2024</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {mockGoals.map((goal) => {
          const progress = (goal.current / goal.target) * 100
          const Icon = goal.icon

          return (
            <div key={goal.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-accent" />
                  <div>
                    <h3 className="font-medium text-foreground">{goal.title}</h3>
                    <p className="text-xs text-muted-foreground">До {goal.deadline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      goal.status === "on-track" ? "default" : goal.status === "behind" ? "destructive" : "secondary"
                    }
                    className={
                      goal.status === "on-track" ? "bg-green-100 text-green-800" : goal.status === "behind" ? "" : ""
                    }
                  >
                    {goal.status === "on-track" ? "В графике" : goal.status === "behind" ? "Отстаем" : "В процессе"}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {goal.current.toLocaleString("ru-RU")} {goal.unit}
                  </span>
                  <span className="font-medium">
                    {goal.target.toLocaleString("ru-RU")} {goal.unit}
                  </span>
                </div>
                <Progress value={Math.min(progress, 100)} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{Math.round(progress)}% выполнено</span>
                  <span>
                    {progress >= 100
                      ? "Цель достигнута!"
                      : `Осталось ${(goal.target - goal.current).toLocaleString("ru-RU")} ${goal.unit}`}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
