"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Calculator, Receipt, Wallet, Target, TrendingUp, TrendingDown, Award } from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const mockData = {
  totalEarned: 85430,
  taxesToPay: 3417,
  netProfit: 81013,
  monthlyGrowth: 15.2,
  goalProgress: 68.3,
  comparisons: {
    lastMonth: 74200, // Прошлый месяц для сравнения
    nicheAverage: 67500, // Средний доход по нише
    yearlyGrowth: 28.5, // Годовой рост
    industryBenchmark: 72000, // Бенчмарк индустрии
    averageCheck: 12500, // Средний чек
    nicheAverageCheck: 15200, // Средний чек по нише
  },
}

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return <span>{count.toLocaleString("ru-RU")}</span>
}

function MiniChart({ data, color = "primary" }: { data: number[]; color?: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1

  return (
    <div className="flex items-end gap-0.5 h-8 w-16">
      {data.map((value, index) => (
        <motion.div
          key={index}
          initial={{ height: 0 }}
          animate={{ height: `${((value - min) / range) * 100}%` }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className={`flex-1 bg-current opacity-60 rounded-sm min-h-[2px]`}
          style={{ minHeight: "2px" }}
        />
      ))}
    </div>
  )
}

function ContextBadge({
  value,
  comparison,
  type = "percentage",
  label,
}: {
  value: number
  comparison: number
  type?: "percentage" | "amount"
  label: string
}) {
  const isPositive = value > comparison
  const difference = type === "percentage" ? ((value - comparison) / comparison) * 100 : value - comparison

  const formatDifference = () => {
    if (type === "percentage") {
      return `${difference > 0 ? "+" : ""}${difference.toFixed(1)}%`
    }
    return `${difference > 0 ? "+" : ""}${difference.toLocaleString()} ₽`
  }

  return (
    <Badge
      variant={isPositive ? "default" : "secondary"}
      className={`text-xs ${isPositive ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
    >
      <div className="flex items-center gap-1">
        {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
        {formatDifference()} {label}
      </div>
    </Badge>
  )
}

export function IncomeOverview() {
  const earningsData = [65000, 72000, 68000, 75000, 82000, 85430]
  const taxData = [2600, 2880, 2720, 3000, 3280, 3417]
  const profitData = [62400, 69120, 65280, 72000, 78720, 81013]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <div className="space-y-4 h-full flex flex-col min-h-[500px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
          className="flex-shrink-0"
        >
          <Card className="bg-gradient-to-br from-primary to-secondary text-white border-0 shadow-space relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/80 to-accent/70" />
            <div className="absolute top-4 right-4 opacity-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Zap className="h-8 w-8" />
              </motion.div>
            </div>
            <div className="relative z-10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium opacity-90">Заработано в этом месяце</CardTitle>
                <Calculator className="h-5 w-5 opacity-80" />
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">
                  <AnimatedCounter value={mockData.totalEarned} /> ₽
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm opacity-90">
                      <Target className="h-4 w-4 mr-1" />
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                        +{mockData.monthlyGrowth}% к прошлому месяцу
                      </motion.span>
                    </div>
                    <MiniChart data={earningsData} />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <ContextBadge
                      value={mockData.totalEarned}
                      comparison={mockData.comparisons.nicheAverage}
                      type="percentage"
                      label="выше среднего по нише"
                    />
                    <Badge variant="outline" className="text-xs bg-white/10 text-white border-white/20">
                      <Award className="h-3 w-3 mr-1" />
                      Топ 15% в нише
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="h-full"
          >
            <Card className="glassmorphic shadow-space hover:shadow-lg transition-all duration-300 relative overflow-hidden h-full">
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="absolute top-3 right-3 w-2 h-2 bg-destructive rounded-full"
              />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Налог к доплате</CardTitle>
                <div className="p-2 bg-destructive/10 rounded-lg">
                  <Receipt className="h-4 w-4 text-destructive" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  <AnimatedCounter value={mockData.taxesToPay} duration={1500} /> ₽
                </div>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">4% налог с самозанятых</p>
                    <MiniChart data={taxData} />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
                      До оплаты: 5 дней
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {((mockData.totalEarned / 2400000) * 100).toFixed(1)}% от лимита НПД
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="h-full"
          >
            <Card className="glassmorphic shadow-space hover:shadow-lg transition-all duration-300 h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Чистая прибыль</CardTitle>
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Wallet className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  <AnimatedCounter value={mockData.netProfit} duration={2500} /> ₽
                </div>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">После вычета налогов</p>
                    <MiniChart data={profitData} />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <ContextBadge
                      value={mockData.netProfit}
                      comparison={mockData.comparisons.lastMonth * 0.96}
                      type="percentage"
                      label="к прошлому месяцу"
                    />
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                      +{mockData.comparisons.yearlyGrowth}% за год
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        whileHover={{ scale: 1.02 }}
        className="h-full"
      >
        <div className="glassmorphic shadow-space hover:shadow-lg transition-all duration-300 h-full p-8 rounded-lg border bg-card text-card-foreground min-h-[500px]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Месячная цель</h3>
              <p className="text-xs text-muted-foreground mt-1">Прогресс выполнения</p>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg">
              <Target className="h-4 w-4 text-primary" />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center flex-1">
            <div className="relative mb-8">
              <svg width={180} height={180} className="transform -rotate-90">
                <circle
                  cx={90}
                  cy={90}
                  r={82}
                  stroke="currentColor"
                  strokeWidth={12}
                  fill="transparent"
                  className="text-muted/20"
                />
                <motion.circle
                  cx={90}
                  cy={90}
                  r={82}
                  stroke="url(#progressGradient)"
                  strokeWidth={12}
                  fill="transparent"
                  strokeDasharray={515.22}
                  strokeDashoffset={515.22 - (mockData.goalProgress / 100) * 515.22}
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 515.22 }}
                  animate={{ strokeDashoffset: 515.22 - (mockData.goalProgress / 100) * 515.22 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3A0CA3" />
                    <stop offset="50%" stopColor="#4361EE" />
                    <stop offset="100%" stopColor="#4CC9F0" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold text-foreground">{Math.round(mockData.goalProgress)}%</div>
                  <div className="text-sm text-muted-foreground">complete</div>
                </motion.div>
              </div>
            </div>

            <div className="w-full space-y-3">
              <div className="flex justify-between items-center text-base">
                <span className="text-muted-foreground">Current:</span>
                <span className="font-medium text-foreground">{mockData.totalEarned.toLocaleString("ru-RU")} ₽</span>
              </div>
              <div className="flex justify-between items-center text-base">
                <span className="text-muted-foreground">Target:</span>
                <span className="font-medium text-foreground">125 000 ₽</span>
              </div>
              <div className="flex justify-between items-center text-base">
                <span className="text-muted-foreground">Remaining:</span>
                <span className="font-medium text-primary">
                  {(125000 - mockData.totalEarned).toLocaleString("ru-RU")} ₽
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Badge variant="outline" className="w-full justify-center text-sm py-3">
              При текущем темпе цель будет достигнута 28 декабря
            </Badge>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
