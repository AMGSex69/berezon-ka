"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, DollarSign, Shield, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

export function AntistressBanner() {
  // Mock data - в реальном приложении это будет из API/состояния
  const todayEarnings = 12500
  const nextAppointment = {
    time: "1ч 15мин",
    clientName: "Иван Петров",
  }
  const taxStatus = "всё чисто"
  const motivationalStatus = "Отличный старт недели!"
  const statusType = "success" // success, warning, info

  const getStatusColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-500/10 text-green-700 border-green-200"
      case "warning":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-200"
      case "info":
        return "bg-blue-500/10 text-blue-700 border-blue-200"
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-200"
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200/50">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Основная информация */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            {/* Заработано сегодня */}
            <div className="flex items-center gap-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Заработано сегодня</p>
                <p className="text-lg font-semibold text-green-700">{todayEarnings.toLocaleString()} ₽</p>
              </div>
            </div>

            {/* Следующая запись */}
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Следующая запись</p>
                <p className="text-lg font-semibold text-blue-700">через {nextAppointment.time}</p>
                <p className="text-xs text-muted-foreground">{nextAppointment.clientName}</p>
              </div>
            </div>

            {/* Налоги */}
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Shield className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Налоги</p>
                <p className="text-lg font-semibold text-purple-700">{taxStatus}</p>
              </div>
            </div>
          </div>

          {/* Мотивационный статус */}
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <Badge variant="outline" className={`px-4 py-2 text-sm font-medium ${getStatusColor(statusType)}`}>
              {motivationalStatus}
            </Badge>
          </div>
        </div>

        {/* Дополнительная мини-информация */}
        <div className="mt-4 pt-4 border-t border-blue-200/30">
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span>📅 Записей на неделе: 8</span>
            <span>💰 До цели месяца: 47,500 ₽</span>
            <span>⚡ Загрузка: 76%</span>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
