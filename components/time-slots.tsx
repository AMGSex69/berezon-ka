"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, User } from "lucide-react"
import { BookingModal } from "./booking-modal"

// Mock time slots for selected day
const mockTimeSlots = [
  { time: "09:00", available: true },
  { time: "10:00", available: false, client: "Анна П.", service: "Консультация" },
  { time: "11:00", available: true },
  { time: "12:00", available: true },
  { time: "13:00", available: true },
  { time: "14:00", available: false, client: "Михаил С.", service: "Аудит" },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
]

export function TimeSlots() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Временные слоты
        </CardTitle>
        <p className="text-sm text-muted-foreground">15 января 2024</p>
      </CardHeader>
      <CardContent className="space-y-2">
        {mockTimeSlots.map((slot) => (
          <div
            key={slot.time}
            className={`p-3 rounded-lg border transition-colors ${
              slot.available ? "border-border hover:border-accent cursor-pointer" : "border-muted bg-muted/50"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">{slot.time}</span>
              {slot.available ? (
                <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
                  Свободно
                </Badge>
              ) : (
                <Badge variant="secondary">Занято</Badge>
              )}
            </div>

            {!slot.available && slot.client && (
              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <User className="h-3 w-3" />
                <span>
                  {slot.client} - {slot.service}
                </span>
              </div>
            )}

            {slot.available && (
              <BookingModal
                selectedDate="2024-01-15"
                selectedTime={slot.time}
                trigger={
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-2 text-xs border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    Записать клиента
                  </Button>
                }
              />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
