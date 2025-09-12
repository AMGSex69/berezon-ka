"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, Plus } from "lucide-react"
import { motion } from "framer-motion"

export function TodayCalendarWidget() {
  // Mock данные - в реальном приложении из API
  const todayAppointments = [
    {
      id: 1,
      time: "10:00",
      client: "Анна Смирнова",
      service: "Консультация",
      duration: "1 час",
      status: "confirmed",
      amount: 5000,
    },
    {
      id: 2,
      time: "14:30",
      client: "Иван Петров",
      service: "Аудит процессов",
      duration: "2 часа",
      status: "confirmed",
      amount: 15000,
    },
    {
      id: 3,
      time: "17:00",
      client: "Свободный слот",
      service: "",
      duration: "1 час",
      status: "free",
      amount: 0,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "free":
        return "bg-gray-100 text-gray-600 border-gray-200"
      default:
        return "bg-gray-100 text-gray-600 border-gray-200"
    }
  }

  const totalTodayRevenue = todayAppointments
    .filter((apt) => apt.status === "confirmed")
    .reduce((sum, apt) => sum + apt.amount, 0)

  return (
    <Card className="h-[400px] flex flex-col">
      <CardHeader className="pb-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Сегодня
          </CardTitle>
          <Badge variant="outline" className="text-xs">
            {todayAppointments.filter((apt) => apt.status === "confirmed").length} записей
          </Badge>
        </div>
        <div className="text-xs text-muted-foreground">Потенциальный доход: {totalTodayRevenue.toLocaleString()} ₽</div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        <div className="space-y-2 flex-1 overflow-y-auto">
          {todayAppointments.map((appointment, index) => (
            <motion.div
              key={appointment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`p-2 rounded-lg border text-xs ${
                appointment.status === "free" ? "border-dashed border-gray-300 bg-gray-50/50" : "border-solid bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 font-medium">
                    <Clock className="h-3 w-3" />
                    {appointment.time}
                  </div>
                  {appointment.status !== "free" && (
                    <Badge variant="outline" className={`text-xs ${getStatusColor(appointment.status)}`}>
                      {appointment.status === "confirmed" ? "Подтверждено" : "Ожидает"}
                    </Badge>
                  )}
                </div>
                {appointment.amount > 0 && (
                  <div className="font-medium text-green-600">{appointment.amount.toLocaleString()} ₽</div>
                )}
              </div>

              {appointment.status === "free" ? (
                <div className="flex items-center justify-between">
                  <div className="text-muted-foreground">Свободный слот ({appointment.duration})</div>
                  <Button size="sm" variant="outline" className="h-5 px-2 text-xs bg-transparent">
                    <Plus className="h-3 w-3 mr-1" />
                    Записать
                  </Button>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {appointment.client}
                  </div>
                  <div className="text-muted-foreground">
                    {appointment.service} • {appointment.duration}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent flex-shrink-0">
          <Calendar className="h-3 w-3 mr-2" />
          Открыть календарь
        </Button>
      </CardContent>
    </Card>
  )
}
