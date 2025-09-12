import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Download, Eye } from "lucide-react"

const mockTaxHistory = [
  {
    id: 1,
    period: "Декабрь 2023",
    income: 98000,
    tax: 5880,
    status: "paid",
    paymentDate: "2024-01-20",
    dueDate: "2024-01-25",
  },
  {
    id: 2,
    period: "Ноябрь 2023",
    income: 112000,
    tax: 6720,
    status: "paid",
    paymentDate: "2023-12-22",
    dueDate: "2023-12-25",
  },
  {
    id: 3,
    period: "Октябрь 2023",
    income: 87000,
    tax: 5220,
    status: "paid",
    paymentDate: "2023-11-23",
    dueDate: "2023-11-25",
  },
  {
    id: 4,
    period: "Сентябрь 2023",
    income: 95000,
    tax: 5700,
    status: "paid",
    paymentDate: "2023-10-24",
    dueDate: "2023-10-25",
  },
]

export function TaxHistory() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            История налогов
          </CardTitle>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockTaxHistory.map((record) => (
            <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-medium text-foreground">{record.period}</h3>
                  <Badge
                    variant={record.status === "paid" ? "default" : "secondary"}
                    className={record.status === "paid" ? "bg-primary text-primary-foreground" : ""}
                  >
                    {record.status === "paid" ? "Оплачено" : "Ожидает"}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Доход</p>
                    <p className="font-medium">{record.income.toLocaleString("ru-RU")} ₽</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Налог</p>
                    <p className="font-medium text-orange-600">{record.tax.toLocaleString("ru-RU")} ₽</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Срок до</p>
                    <p className="font-medium">{new Date(record.dueDate).toLocaleDateString("ru-RU")}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Оплачено</p>
                    <p className="font-medium">
                      {record.paymentDate ? new Date(record.paymentDate).toLocaleDateString("ru-RU") : "—"}
                    </p>
                  </div>
                </div>
              </div>

              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
