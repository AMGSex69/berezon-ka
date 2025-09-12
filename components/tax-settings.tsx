"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Settings, Bell, CreditCard } from "lucide-react"

export function TaxSettings() {
  const [autoPayment, setAutoPayment] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [paymentMethod, setPaymentMethod] = useState("manual")
  const [reminderDays, setReminderDays] = useState("3")

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Настройки налогов
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Tax Status */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Налоговый статус</Label>
          <Select defaultValue="npd">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="npd">
                <div className="flex flex-col">
                  <span>Самозанятый (НПД)</span>
                  <span className="text-xs text-muted-foreground">4% / 6%</span>
                </div>
              </SelectItem>
              <SelectItem value="ip">
                <div className="flex flex-col">
                  <span>Индивидуальный предприниматель</span>
                  <span className="text-xs text-muted-foreground">УСН 6%</span>
                </div>
              </SelectItem>
              <SelectItem value="ooo">
                <div className="flex flex-col">
                  <span>ООО</span>
                  <span className="text-xs text-muted-foreground">УСН 6% / 15%</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Auto Payment */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label className="text-sm font-medium flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Автоплатеж налогов
            </Label>
            <p className="text-xs text-muted-foreground">Автоматическая оплата до срока</p>
          </div>
          <Switch checked={autoPayment} onCheckedChange={setAutoPayment} />
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Уведомления
            </Label>
            <p className="text-xs text-muted-foreground">Напоминания о сроках</p>
          </div>
          <Switch checked={notifications} onCheckedChange={setNotifications} />
        </div>

        {/* Reminder Days */}
        {notifications && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Напоминать за</Label>
            <Select value={reminderDays} onValueChange={setReminderDays}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 день</SelectItem>
                <SelectItem value="3">3 дня</SelectItem>
                <SelectItem value="7">7 дней</SelectItem>
                <SelectItem value="14">14 дней</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Payment Method */}
        {autoPayment && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Способ оплаты</Label>
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manual">Ручная оплата</SelectItem>
                <SelectItem value="tinkoff">Тинькофф Банк</SelectItem>
                <SelectItem value="sber">Сбербанк</SelectItem>
                <SelectItem value="alfa">Альфа-Банк</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <Button variant="outline" className="w-full bg-transparent">
          Сохранить настройки
        </Button>
      </CardContent>
    </Card>
  )
}
