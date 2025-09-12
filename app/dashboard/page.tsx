"use client"

import { UnifiedHeader } from "@/components/unified-header"
import { IncomeOverview } from "@/components/income-overview"
import { QuickActions } from "@/components/quick-actions"
import { RecentTransactions } from "@/components/recent-transactions"
import { SmartInsights } from "@/components/smart-insights"
import { AntistressBanner } from "@/components/antistress-banner"
import { CashFlowForecast } from "@/components/cash-flow-forecast"
import { TodayCalendarWidget } from "@/components/today-calendar-widget"
import { motion } from "framer-motion"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <UnifiedHeader variant="dashboard" />

      <div className="container mx-auto px-4 py-6 max-w-7xl space-y-6">
        {/* ЗОНА 1: Сводка - Антистресс-баннер + главные цифры */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <AntistressBanner />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full"
        >
          <IncomeOverview />
        </motion.div>

        {/* ЗОНА 2: Действия и предпросмотр - равномерная сетка 3 колонки */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="grid gap-4 lg:grid-cols-3 lg:h-[400px]">
            <QuickActions />
            <TodayCalendarWidget />
            <CashFlowForecast />
          </div>
        </motion.div>

        {/* ЗОНА 3: Инсайты */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <SmartInsights />
        </motion.div>

        {/* ЗОНА 4: Детальная аналитика */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <RecentTransactions />
        </motion.div>
      </div>
    </div>
  )
}
