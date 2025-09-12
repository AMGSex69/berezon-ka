"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const mockClientsData = [
  { month: "Авг", newClients: 8, totalClients: 35, appointments: 18 },
  { month: "Сен", newClients: 5, totalClients: 38, appointments: 22 },
  { month: "Окт", newClients: 7, totalClients: 42, appointments: 19 },
  { month: "Ноя", newClients: 9, totalClients: 45, appointments: 25 },
  { month: "Дек", newClients: 4, totalClients: 46, appointments: 21 },
  { month: "Янв", newClients: 6, totalClients: 47, appointments: 23 },
]

export function ClientsChart() {
  const maxAppointments = Math.max(...mockClientsData.map((d) => d.appointments))
  const maxNewClients = Math.max(...mockClientsData.map((d) => d.newClients))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Клиентская база</CardTitle>
        <p className="text-sm text-muted-foreground">Рост клиентов и количество записей</p>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <div className="flex items-end justify-between h-[200px] gap-2 mb-4">
            {mockClientsData.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="relative w-full h-full flex items-end justify-center gap-1">
                  {/* Appointments bar */}
                  <div
                    className="w-4 bg-secondary rounded-t-sm transition-all duration-1000 ease-out"
                    style={{
                      height: `${(data.appointments / maxAppointments) * 100}%`,
                      animationDelay: `${index * 100}ms`,
                    }}
                  />
                  {/* New clients bar */}
                  <div
                    className="w-4 bg-primary rounded-t-sm transition-all duration-1000 ease-out"
                    style={{
                      height: `${(data.newClients / maxNewClients) * 100}%`,
                      animationDelay: `${index * 150}ms`,
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{data.month}</span>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 text-xs mb-4">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-primary rounded-sm" />
              <span>Новые клиенты</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-secondary rounded-sm" />
              <span>Записи</span>
            </div>
          </div>

          {/* Current stats */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="font-medium">Всего клиентов</div>
              <div className="text-primary font-semibold">47</div>
            </div>
            <div className="text-center">
              <div className="font-medium">Новых в январе</div>
              <div className="text-secondary font-semibold">6</div>
            </div>
            <div className="text-center">
              <div className="font-medium">Записей в январе</div>
              <div className="text-muted-foreground font-semibold">23</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
