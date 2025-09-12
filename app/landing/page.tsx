import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calculator, Calendar, Users, TrendingUp, Shield, ArrowRight, Zap } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-500/20 animate-pulse"></div>
              <span className="text-white font-bold text-sm relative z-10">O</span>
            </div>
            <span className="text-xl font-bold text-foreground">Orbita</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Возможности
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Тарифы
            </a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              Отзывы
            </a>
          </nav>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              Войти
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Попробовать бесплатно
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-accent/10 text-accent border-accent/20">🚀 Новинка для самозанятых</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Ваш бизнес под контролем с <span className="text-primary">Orbita</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Современная операционная система для самозанятых и микробизнеса. Учет доходов, календарь записи клиентов,
            расчет налогов и аналитика в одном месте.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
              <Link href="/" className="flex items-center">
                Начать работу <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              Посмотреть демо
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">✨ Бесплатно на 14 дней • Без привязки карты</p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Все инструменты в одном месте</h2>
            <p className="text-xl text-muted-foreground">
              Orbita объединяет все необходимые функции для успешного ведения бизнеса
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border shadow-card-modern hover:shadow-banking transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Calculator className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Учет доходов</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Красивый дашборд с автоматическим расчетом налогов НПД. Видите сколько заработали и сколько нужно
                  заплатить.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-card-modern hover:shadow-banking transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">Умный календарь</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Настройте рабочие дни, отметьте выходные. Клиенты видят свободное время и записываются сами.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-card-modern hover:shadow-banking transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">База клиентов</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Управляйте клиентами, отслеживайте историю посещений и планируйте будущие встречи.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-card-modern hover:shadow-banking transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">Аналитика роста</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Отслеживайте прогресс, максимальную загрузку и потенциальный доход. Получайте рекомендации.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-card-modern hover:shadow-banking transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Налоговый помощник</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Автоматический расчет НПД, напоминания о платежах и контроль годового лимита.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-card-modern hover:shadow-banking transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">Быстрые действия</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Добавляйте доходы, записывайте клиентов и выполняйте другие задачи в один клик.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Готовы начать зарабатывать больше?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Присоединяйтесь к тысячам самозанятых, которые уже используют Orbita для роста своего бизнеса
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
            <Link href="/" className="flex items-center">
              Попробовать бесплатно <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-500/20 animate-pulse"></div>
                  <span className="text-white font-bold text-sm relative z-10">O</span>
                </div>
                <span className="text-xl font-bold text-foreground">Orbita</span>
              </div>
              <p className="text-muted-foreground">Современная операционная система для самозанятых и микробизнеса</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Продукт</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Возможности
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Тарифы
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Поддержка</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Помощь
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Документация
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Контакты
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Компания</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    О нас
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Блог
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Карьера
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Orbita. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
