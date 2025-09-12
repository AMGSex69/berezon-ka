"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calculator, Plus, Minus } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface TaxCalculation {
  income: number
  clientType: "individual" | "business"
  taxRate: number
  taxAmount: number
  netIncome: number
}

export function TaxCalculator() {
  const [income, setIncome] = useState("")
  const [clientType, setClientType] = useState<"individual" | "business">("individual")
  const [calculations, setCalculations] = useState<TaxCalculation[]>([])

  const calculateTax = () => {
    const incomeAmount = Number.parseFloat(income)
    if (isNaN(incomeAmount) || incomeAmount <= 0) return

    const taxRate = clientType === "individual" ? 4 : 6
    const taxAmount = (incomeAmount * taxRate) / 100
    const netIncome = incomeAmount - taxAmount

    const newCalculation: TaxCalculation = {
      income: incomeAmount,
      clientType,
      taxRate,
      taxAmount,
      netIncome,
    }

    setCalculations([newCalculation, ...calculations])
    setIncome("")
  }

  const removeCalculation = (index: number) => {
    setCalculations(calculations.filter((_, i) => i !== index))
  }

  const totalIncome = calculations.reduce((sum, calc) => sum + calc.income, 0)
  const totalTax = calculations.reduce((sum, calc) => sum + calc.taxAmount, 0)
  const totalNet = calculations.reduce((sum, calc) => sum + calc.netIncome, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Calculator className="h-5 w-5 text-accent" />
          Калькулятор НПД
        </CardTitle>
        <p className="text-sm text-muted-foreground">Рассчитайте налог на профессиональный доход для ваших услуг</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Input Form */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="income">Сумма дохода</Label>
            <Input
              id="income"
              type="number"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              placeholder="Введите сумму"
            />
          </div>

          <div className="space-y-2">
            <Label>Тип клиента</Label>
            <Select value={clientType} onValueChange={(value: "individual" | "business") => setClientType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="individual">
                  <div className="flex flex-col">
                    <span>Физическое лицо</span>
                    <span className="text-xs text-muted-foreground">НПД 4%</span>
                  </div>
                </SelectItem>
                <SelectItem value="business">
                  <div className="flex flex-col">
                    <span>Юридическое лицо</span>
                    <span className="text-xs text-muted-foreground">НПД 6%</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button onClick={calculateTax} className="w-full bg-accent hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-2" />
              Рассчитать
            </Button>
          </div>
        </div>

        {/* Current Calculation Preview */}
        {income && (
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Доход</p>
                <p className="font-semibold">{Number.parseFloat(income).toLocaleString("ru-RU")} ₽</p>
              </div>
              <div>
                <p className="text-muted-foreground">Налог ({clientType === "individual" ? "4%" : "6%"})</p>
                <p className="font-semibold text-orange-600">
                  {((Number.parseFloat(income) * (clientType === "individual" ? 4 : 6)) / 100).toLocaleString("ru-RU")}{" "}
                  ₽
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">К получению</p>
                <p className="font-semibold text-secondary">
                  {(
                    Number.parseFloat(income) -
                    (Number.parseFloat(income) * (clientType === "individual" ? 4 : 6)) / 100
                  ).toLocaleString("ru-RU")}{" "}
                  ₽
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Calculations List */}
        {calculations.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Расчеты за сессию</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {calculations.map((calc, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-card border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Badge variant={calc.clientType === "individual" ? "secondary" : "outline"}>
                      {calc.clientType === "individual" ? "ФЛ 4%" : "ЮЛ 6%"}
                    </Badge>
                    <div className="text-sm">
                      <span className="font-medium">{calc.income.toLocaleString("ru-RU")} ₽</span>
                      <span className="text-muted-foreground mx-2">→</span>
                      <span className="text-orange-600">-{calc.taxAmount.toLocaleString("ru-RU")} ₽</span>
                      <span className="text-muted-foreground mx-2">=</span>
                      <span className="text-secondary">{calc.netIncome.toLocaleString("ru-RU")} ₽</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeCalculation(index)}>
                    <Minus className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Session Totals */}
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Общий доход</p>
                  <p className="font-bold text-lg">{totalIncome.toLocaleString("ru-RU")} ₽</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Общий налог</p>
                  <p className="font-bold text-lg text-orange-600">{totalTax.toLocaleString("ru-RU")} ₽</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Чистый доход</p>
                  <p className="font-bold text-lg text-secondary">{totalNet.toLocaleString("ru-RU")} ₽</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
