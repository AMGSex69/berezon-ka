import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, DollarSign, TrendingUp } from "lucide-react"

const mockStats = {
  totalClients: 47,
  appointmentsThisMonth: 23,
  averageRevenue: 12500,
  clientGrowth: 8.5,
}

export function ClientsStats() {
  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Всего клиентов</CardTitle>
          <Users className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{mockStats.totalClients}</div>
          <p className="text-xs text-muted-foreground mt-1">Активных клиентов</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Записей в месяце</CardTitle>
          <Calendar className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{mockStats.appointmentsThisMonth}</div>
          <p className="text-xs text-muted-foreground mt-1">Январь 2024</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Средний чек</CardTitle>
          <DollarSign className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{mockStats.averageRevenue.toLocaleString("ru-RU")} ₽</div>
          <p className="text-xs text-muted-foreground mt-1">За услугу</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Рост клиентов</CardTitle>
          <TrendingUp className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">+{mockStats.clientGrowth}%</div>
          <p className="text-xs text-muted-foreground mt-1">К прошлому месяцу</p>
        </CardContent>
      </Card>
    </>
  )
}
