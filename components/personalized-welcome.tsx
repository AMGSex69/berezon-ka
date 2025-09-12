"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Zap, TrendingDown, Calculator } from "lucide-react"

export function PersonalizedWelcome() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative overflow-hidden rounded-2xl glassmorphic p-8 shadow-space">
      <div className="absolute top-6 right-6 opacity-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <Zap className="h-10 w-10 text-primary" />
        </motion.div>
      </div>

      <div className="relative z-10">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-2">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Анти-Стресс Дашборд
            </span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent text-balance mb-3">
            Вы заработали 85,430 ₽!
          </h1>
          <p className="text-muted-foreground text-lg">Ваши финансы под контролем. Все идет по плану.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-8 mt-6"
        >
          <div className="flex items-center gap-3 text-sm">
            <div className="p-2 rounded-lg bg-destructive/10">
              <TrendingDown className="h-4 w-4 text-destructive" />
            </div>
            <div>
              <div className="font-medium text-foreground">К доплате налог: 3,417 ₽</div>
              <div className="text-xs text-muted-foreground">4% от дохода</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="p-2 rounded-lg bg-primary/10">
              <Calculator className="h-4 w-4 text-primary" />
            </div>
            <div>
              <div className="font-medium text-foreground">Чистая прибыль: 81,013 ₽</div>
              <div className="text-xs text-muted-foreground">После вычета налогов</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
