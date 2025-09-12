"use client"

import { motion } from "framer-motion"
import { UnifiedHeader } from "@/components/unified-header"
import { TaxHeader } from "@/components/tax-header"
import { TaxCalculator } from "@/components/tax-calculator"
import { TaxSettings } from "@/components/tax-settings"
import { TaxSummary } from "@/components/tax-summary"
import { TaxHistory } from "@/components/tax-history"

export default function TaxesPage() {
  return (
    <div className="min-h-screen bg-background">
      <UnifiedHeader variant="dashboard" />
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <TaxHeader />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-6 lg:grid-cols-3 mb-8"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <TaxCalculator />
            <TaxHistory />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <TaxSummary />
            <TaxSettings />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
