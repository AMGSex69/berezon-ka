import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone, Mail, Calendar, MoreHorizontal } from "lucide-react"

const mockClients = [
  {
    id: 1,
    name: "Анна Петрова",
    email: "anna.petrova@email.com",
    phone: "+7 (999) 123-45-67",
    lastVisit: "2024-01-15",
    totalSpent: 25000,
    status: "active",
    nextAppointment: "2024-01-20",
  },
  {
    id: 2,
    name: 'ООО "Техносфера"',
    email: "contact@technosfera.ru",
    phone: "+7 (495) 123-45-67",
    lastVisit: "2024-01-14",
    totalSpent: 75000,
    status: "vip",
    nextAppointment: null,
  },
  {
    id: 3,
    name: "Михаил Сидоров",
    email: "m.sidorov@company.com",
    phone: "+7 (916) 987-65-43",
    lastVisit: "2024-01-13",
    totalSpent: 45000,
    status: "active",
    nextAppointment: "2024-01-25",
  },
  {
    id: 4,
    name: "Елена Козлова",
    email: "elena.kozlova@gmail.com",
    phone: "+7 (903) 555-12-34",
    lastVisit: "2024-01-12",
    totalSpent: 16000,
    status: "new",
    nextAppointment: "2024-01-18",
  },
]

export function ClientsList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Список клиентов</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockClients.map((client) => (
            <div key={client.id} className="flex items-center justify-between p-4 rounded-lg border bg-card">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground">{client.name}</h3>
                  <Badge
                    variant={client.status === "vip" ? "default" : client.status === "new" ? "secondary" : "outline"}
                    className={
                      client.status === "vip"
                        ? "bg-accent text-accent-foreground"
                        : client.status === "new"
                          ? "bg-secondary text-secondary-foreground"
                          : ""
                    }
                  >
                    {client.status === "vip" ? "VIP" : client.status === "new" ? "Новый" : "Активный"}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Mail className="h-3 w-3" />
                    {client.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    {client.phone}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Последний визит: {new Date(client.lastVisit).toLocaleDateString("ru-RU")}
                  </div>
                </div>

                {client.nextAppointment && (
                  <div className="mt-2">
                    <Badge variant="outline" className="text-xs">
                      Следующая запись: {new Date(client.nextAppointment).toLocaleDateString("ru-RU")}
                    </Badge>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-semibold text-foreground">{client.totalSpent.toLocaleString("ru-RU")} ₽</p>
                  <p className="text-xs text-muted-foreground">Общая сумма</p>
                </div>

                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
