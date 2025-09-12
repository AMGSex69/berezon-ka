import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Users, Target, DollarSign, TrendingUp } from "lucide-react"

// Mock analytics data
const mockAnalytics = {
  maxClientsPerMonth: 60,
  currentClients: 23,
  potentialRevenue: 300000,
  actualRevenue: 125000,
  monthlyGoal: 200000,
  efficiency: 76,
}

export function ProgressOverview() {
  const clientProgress = (mockAnalytics.currentClients / mockAnalytics.maxClientsPerMonth) * 100
  const revenueProgress = (mockAnalytics.actualRevenue / mockAnalytics.potentialRevenue) * 100
  const goalProgress = (mockAnalytics.actualRevenue / mockAnalytics.monthlyGoal) * 100

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Загрузка клиентами</CardTitle>
          <Users className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{mockAnalytics.currentClients}</div>
          <div className="flex items-center gap-2 mt-2">
            <Progress value={clientProgress} className="flex-1 h-2" />
            <span className="text-xs text-muted-foreground">{Math.round(clientProgress)}%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">из {mockAnalytics.maxClientsPerMonth} максимум в месяц</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Потенциальный доход</CardTitle>
          <Target className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {mockAnalytics.potentialRevenue.toLocaleString("ru-RU")} ₽
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Progress value={revenueProgress} className="flex-1 h-2" />
            <span className="text-xs text-muted-foreground">{Math.round(revenueProgress)}%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            реализовано {mockAnalytics.actualRevenue.toLocaleString("ru-RU")} ₽
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Цель месяца</CardTitle>
          <DollarSign className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {mockAnalytics.monthlyGoal.toLocaleString("ru-RU")} ₽
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Progress value={goalProgress} className="flex-1 h-2" />
            <span className="text-xs text-muted-foreground">{Math.round(goalProgress)}%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {goalProgress > 100
              ? "Цель превышена!"
              : `Осталось ${(mockAnalytics.monthlyGoal - mockAnalytics.actualRevenue).toLocaleString("ru-RU")} ₽`}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Эффективность</CardTitle>
          <TrendingUp className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{mockAnalytics.efficiency}%</div>
          <div className="flex items-center gap-2 mt-2">
            <Progress value={mockAnalytics.efficiency} className="flex-1 h-2" />
          </div>
          <p className="text-xs text-muted-foreground mt-1">Использование рабочего времени</p>
        </CardContent>
      </Card>
    </>
  )
}
