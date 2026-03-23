import { 
  Bus, 
  Users, 
  Route, 
  MapPin, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  Clock
} from 'lucide-react';
import { StatCard } from './StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dashboardStats, mockAssignments, mockVehicles } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function DashboardView() {
  const activeAssignments = mockAssignments.filter(a => a.status === 'В пути');
  const maintenanceVehicles = mockVehicles.filter(v => 
    v.status === 'На обслуживании' || v.status === 'В ремонте'
  );

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Панель управления</h1>
          <p className="text-slate-500 mt-1">Обзор системы учета транспортных средств</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Calendar className="h-4 w-4" />
          <span>{new Date().toLocaleDateString('ru-RU', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Всего ТС"
          value={dashboardStats.totalVehicles}
          description={`${dashboardStats.activeVehicles} активных`}
          icon={Bus}
          iconClassName="bg-blue-100 text-blue-600"
          trend={{ value: 5, isPositive: true }}
        />
        <StatCard
          title="Водители"
          value={dashboardStats.totalDrivers}
          description={`${dashboardStats.activeDrivers} на смене`}
          icon={Users}
          iconClassName="bg-green-100 text-green-600"
          trend={{ value: 2, isPositive: true }}
        />
        <StatCard
          title="Маршруты"
          value={dashboardStats.totalRoutes}
          description={`${dashboardStats.activeRoutes} активных`}
          icon={Route}
          iconClassName="bg-purple-100 text-purple-600"
        />
        <StatCard
          title="Выручка сегодня"
          value={`${dashboardStats.todayRevenue.toLocaleString('ru-RU')} ₽`}
          description={`${dashboardStats.todayTrips} рейсов`}
          icon={TrendingUp}
          iconClassName="bg-emerald-100 text-emerald-600"
          trend={{ value: 12, isPositive: true }}
        />
      </div>

      {/* Основной контент */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Активные рейсы */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Активные рейсы
            </CardTitle>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              {activeAssignments.length} в пути
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeAssignments.map((assignment) => (
                <div 
                  key={assignment.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Bus className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{assignment.vehiclePlate}</p>
                      <p className="text-sm text-slate-500">{assignment.driverName}</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-slate-900">{assignment.routeName}</p>
                    <p className="text-sm text-slate-500">{assignment.startTime}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-green-100 text-green-700">
                      В пути
                    </Badge>
                    <p className="text-sm text-slate-500 mt-1">
                      {assignment.passengersCount} пасс.
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Показать все рейсы
            </Button>
          </CardContent>
        </Card>

        {/* Боковая панель */}
        <div className="space-y-6">
          {/* Требуется внимание */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                Требуется внимание
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {maintenanceVehicles.map((vehicle) => (
                  <div 
                    key={vehicle.id}
                    className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg"
                  >
                    <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Bus className="h-4 w-4 text-amber-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 text-sm">{vehicle.licensePlate}</p>
                      <p className="text-xs text-slate-500">{vehicle.model}</p>
                    </div>
                    <Badge className={cn(
                      "flex-shrink-0",
                      vehicle.status === 'На обслуживании' 
                        ? "bg-blue-100 text-blue-700" 
                        : "bg-red-100 text-red-700"
                    )}>
                      {vehicle.status}
                    </Badge>
                  </div>
                ))}
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                  <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-4 w-4 text-amber-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 text-sm">ТО приближается</p>
                    <p className="text-xs text-slate-500">А123БВ777 - через 15 дней</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Быстрые действия */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Быстрые действия</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Bus className="mr-2 h-4 w-4" />
                  Добавить ТС
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Добавить водителя
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Route className="mr-2 h-4 w-4" />
                  Создать маршрут
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MapPin className="mr-2 h-4 w-4" />
                  Назначить на маршрут
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
