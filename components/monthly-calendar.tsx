"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

// Mock appointments data
const mockAppointments = {
  "2024-01-15": [
    { id: 1, time: "10:00", client: "Анна П.", service: "Консультация" },
    { id: 2, time: "14:00", client: "Михаил С.", service: "Аудит" },
  ],
  "2024-01-17": [{ id: 3, time: "11:00", client: "Елена К.", service: "Обучение" }],
  "2024-01-19": [
    { id: 4, time: "09:00", client: "ООО Техносфера", service: "Стратегия" },
    { id: 5, time: "15:00", client: "Петр И.", service: "Консультация" },
  ],
}

const workingDays = [1, 3, 5, 6] // Monday, Wednesday, Friday, Saturday (Tuesday and Thursday off)

export function MonthlyCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 1)) // January 2024
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < (startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1); i++) {
      days.push(null)
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }

    return days
  }

  const formatDateKey = (day: number) => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  }

  const isWorkingDay = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    return workingDays.includes(date.getDay())
  }

  const hasAppointments = (day: number) => {
    const dateKey = formatDateKey(day)
    return mockAppointments[dateKey as keyof typeof mockAppointments]?.length > 0
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const days = getDaysInMonth(currentDate)
  const monthNames = [
    "Январь",
    "Февраль",
    "Март",
    "Апрель",
    "Май",
    "Июнь",
    "Июль",
    "Август",
    "Сентябрь",
    "Октябрь",
    "Ноябрь",
    "Декабрь",
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1 mb-4">
          {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            if (day === null) {
              return <div key={index} className="p-2" />
            }

            const dateKey = formatDateKey(day)
            const isWorking = isWorkingDay(day)
            const hasAppts = hasAppointments(day)
            const isSelected = selectedDate === dateKey
            const isToday = day === 15 // Mock today as 15th

            return (
              <button
                key={day}
                onClick={() => setSelectedDate(dateKey)}
                className={cn(
                  "p-2 text-sm rounded-md transition-colors relative",
                  "hover:bg-muted",
                  isSelected && "bg-accent text-accent-foreground",
                  !isWorking && "text-muted-foreground bg-muted/50",
                  isToday && !isSelected && "bg-primary/10 text-primary font-semibold",
                )}
              >
                {day}
                {hasAppts && (
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                    <div className="w-1 h-1 bg-accent rounded-full" />
                  </div>
                )}
                {!isWorking && (
                  <div className="absolute top-1 right-1">
                    <div className="w-1 h-1 bg-red-400 rounded-full" />
                  </div>
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-accent rounded-full" />
            <span>Есть записи</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-red-400 rounded-full" />
            <span>Выходной</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
