import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Mock transaction data
const mockTransactions = [
  {
    id: 1,
    client: "Анна Петрова",
    service: "Консультация по маркетингу",
    amount: 5000,
    date: "2024-01-15",
    status: "paid",
  },
  {
    id: 2,
    client: 'ООО "Техносфера"',
    service: "Разработка стратегии",
    amount: 25000,
    date: "2024-01-14",
    status: "pending",
  },
  {
    id: 3,
    client: "Михаил Сидоров",
    service: "Аудит процессов",
    amount: 15000,
    date: "2024-01-13",
    status: "paid",
  },
  {
    id: 4,
    client: "Елена Козлова",
    service: "Обучение команды",
    amount: 8000,
    date: "2024-01-12",
    status: "paid",
  },
]

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Последние операции</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockTransactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">{transaction.client}</p>
                <p className="text-xs text-muted-foreground">{transaction.service}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(transaction.date).toLocaleDateString("ru-RU")}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-semibold text-foreground">{transaction.amount.toLocaleString("ru-RU")} ₽</span>
                <Badge
                  variant={transaction.status === "paid" ? "default" : "secondary"}
                  className={transaction.status === "paid" ? "bg-primary/10 text-primary border-primary/20" : ""}
                >
                  {transaction.status === "paid" ? "Оплачено" : "Ожидает"}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
