"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const mockRevenueData = [
  { month: "Авг", revenue: 85000, goal: 150000 },
  { month: "Сен", revenue: 95000, goal: 150000 },
  { month: "Окт", revenue: 87000, goal: 160000 },
  { month: "Ноя", revenue: 112000, goal: 170000 },
  { month: "Дек", revenue: 98000, goal: 180000 },
  { month: "Янв", revenue: 125000, goal: 200000 },
]

export function RevenueChart() {
  const maxValue = Math.max(...mockRevenueData.map((d) => Math.max(d.revenue, d.goal)))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Динамика доходов</CardTitle>
        <p className="text-sm text-muted-foreground">Сравнение фактических доходов с целями</p>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <div className="flex items-end justify-between h-[240px] gap-2 mb-4">
            {mockRevenueData.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="relative w-full h-full flex items-end justify-center gap-1">
                  {/* Goal bar (background) */}
                  <div
                    className="w-3 bg-secondary/30 rounded-t-sm"
                    style={{ height: `${(data.goal / maxValue) * 100}%` }}
                  />
                  {/* Revenue bar */}
                  <div
                    className="w-3 bg-primary rounded-t-sm transition-all duration-1000 ease-out"
                    style={{
                      height: `${(data.revenue / maxValue) * 100}%`,
                      animationDelay: `${index * 100}ms`,
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{data.month}</span>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-primary rounded-sm" />
              <span>Доход</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-secondary/30 rounded-sm" />
              <span>Цель</span>
            </div>
          </div>

          {/* Values on hover */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="font-medium">Текущий доход</div>
              <div className="text-primary font-semibold">125 000 ₽</div>
            </div>
            <div className="text-center">
              <div className="font-medium">Цель</div>
              <div className="text-secondary font-semibold">200 000 ₽</div>
            </div>
            <div className="text-center">
              <div className="font-medium">Прогресс</div>
              <div className="text-muted-foreground font-semibold">62.5%</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
