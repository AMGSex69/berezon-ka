"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useState } from "react"

const weekDays = [
  { id: "monday", label: "Понедельник", short: "Пн" },
  { id: "tuesday", label: "Вторник", short: "Вт" },
  { id: "wednesday", label: "Среда", short: "Ср" },
  { id: "thursday", label: "Четверг", short: "Чт" },
  { id: "friday", label: "Пятница", short: "Пт" },
  { id: "saturday", label: "Суббота", short: "Сб" },
  { id: "sunday", label: "Воскресенье", short: "Вс" },
]

export function WorkingDaysSettings() {
  const [workingDays, setWorkingDays] = useState({
    monday: true,
    tuesday: false, // User example: Tuesday off
    wednesday: true,
    thursday: false, // User example: Thursday off
    friday: true,
    saturday: true,
    sunday: false,
  })

  const handleDayToggle = (dayId: string) => {
    setWorkingDays((prev) => ({
      ...prev,
      [dayId]: !prev[dayId as keyof typeof prev],
    }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Рабочие дни</CardTitle>
        <p className="text-sm text-muted-foreground">Выберите дни, когда вы принимаете клиентов</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {weekDays.map((day) => (
          <div key={day.id} className="flex items-center justify-between">
            <Label htmlFor={day.id} className="text-sm font-medium">
              {day.label}
            </Label>
            <Switch
              id={day.id}
              checked={workingDays[day.id as keyof typeof workingDays]}
              onCheckedChange={() => handleDayToggle(day.id)}
              className="data-[state=unchecked]:bg-muted data-[state=unchecked]:border-border data-[state=checked]:bg-primary"
            />
          </div>
        ))}

        <div className="pt-4 border-t">
          <p className="text-xs text-muted-foreground">Клиенты смогут записываться только в выбранные дни</p>
        </div>
      </CardContent>
    </Card>
  )
}
