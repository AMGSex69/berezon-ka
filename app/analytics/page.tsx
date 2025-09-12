"use client"

import { motion } from "framer-motion"
import { UnifiedHeader } from "@/components/unified-header"
import { AnalyticsHeader } from "@/components/analytics-header"
import { ProgressOverview } from "@/components/progress-overview"
import { RevenueChart } from "@/components/revenue-chart"
import { ClientsChart } from "@/components/clients-chart"
import { GoalsProgress } from "@/components/goals-progress"
import { GrowthRecommendations } from "@/components/growth-recommendations"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <UnifiedHeader variant="dashboard" />
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <AnalyticsHeader />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-6 lg:grid-cols-4 mb-8"
        >
          <ProgressOverview />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid gap-6 lg:grid-cols-2 mb-8"
        >
          <RevenueChart />
          <ClientsChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid gap-6 lg:grid-cols-3 mb-8"
        >
          <div className="lg:col-span-2">
            <GoalsProgress />
          </div>
          <GrowthRecommendations />
        </motion.div>
      </div>
    </div>
  )
}
