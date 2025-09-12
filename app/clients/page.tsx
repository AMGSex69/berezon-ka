import { UnifiedHeader } from "@/components/unified-header"
import { ClientsHeader } from "@/components/clients-header"
import { ClientsList } from "@/components/clients-list"
import { ClientsStats } from "@/components/clients-stats"

export default function ClientsPage() {
  return (
    <div className="min-h-screen bg-background">
      <UnifiedHeader variant="dashboard" />
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <ClientsHeader />

        <div className="grid gap-6 lg:grid-cols-4 mb-8">
          <ClientsStats />
        </div>

        <ClientsList />
      </div>
    </div>
  )
}
