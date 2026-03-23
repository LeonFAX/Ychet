import { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  TrendingUp,
  Users,
  Bus,
  Route,
  DollarSign
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockAssignments, mockVehicles } from '@/data/mockData';

export function ReportsView() {
  const [period, setPeriod] = useState('month');

  // Расчет статистики
  const completedTrips = mockAssignments.filter(a => a.status === 'Завершен');
  const totalRevenue = completedTrips.reduce((sum, a) => sum + (a.revenue || 0), 0);
  const totalPassengers = completedTrips.reduce((sum, a) => sum + (a.passengersCount || 0), 0);
  const avgRevenuePerTrip = completedTrips.length > 0 ? totalRevenue / completedTrips.length : 0;

  // Статистика по маршрутам
  const routeStats = mockAssignments.reduce((acc, assignment) => {
    if (!acc[assignment.routeName]) {
      acc[assignment.routeName] = { trips: 0, revenue: 0, passengers: 0 };
    }
    if (assignment.status === 'Завершен') {
      acc[assignment.routeName].trips++;
      acc[assignment.routeName].revenue += assignment.revenue || 0;
      acc[assignment.routeName].passengers += assignment.passengersCount || 0;
    }
    return acc;
  }, {} as Record<string, { trips: number; revenue: number; passengers: number }>);

  // Статистика по водителям
  const driverStats = mockAssignments.reduce((acc, assignment) => {
    if (!acc[assignment.driverName]) {
      acc[assignment.driverName] = { trips: 0, revenue: 0 };
    }
    if (assignment.status === 'Завершен') {
      acc[assignment.driverName].trips++;
      acc[assignment.driverName].revenue += assignment.revenue || 0;
    }
    return acc;
  }, {} as Record<string, { trips: number; revenue: number }>);

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Отчеты и аналитика</h1>
          <p className="text-slate-500 mt-1">Статистика и анализ работы транспорта</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-3 py-2 border rounded-md text-sm bg-white"
          >
            <option value="day">Сегодня</option>
            <option value="week">Неделя</option>
            <option value="month">Месяц</option>
            <option value="year">Год</option>
          </select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Экспорт
          </Button>
        </div>
      </div>

      {/* Ключевые показатели */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Всего рейсов
            </CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Route className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTrips.length}</div>
            <p className="text-xs text-slate-500 mt-1">Завершенных рейсов</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Общая выручка
            </CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRevenue.toLocaleString('ru-RU')} ₽</div>
            <p className="text-xs text-slate-500 mt-1">За выбранный период</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Пассажиров
            </CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="h-4 w-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPassengers.toLocaleString('ru-RU')}</div>
            <p className="text-xs text-slate-500 mt-1">Перевезено пассажиров</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Средний чек
            </CardTitle>
            <div className="p-2 bg-amber-100 rounded-lg">
              <TrendingUp className="h-4 w-4 text-amber-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(avgRevenuePerTrip).toLocaleString('ru-RU')} ₽</div>
            <p className="text-xs text-slate-500 mt-1">На один рейс</p>
          </CardContent>
        </Card>
      </div>

      {/* Табы с отчетами */}
      <Tabs defaultValue="routes" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
          <TabsTrigger value="routes">По маршрутам</TabsTrigger>
          <TabsTrigger value="drivers">По водителям</TabsTrigger>
          <TabsTrigger value="vehicles">По ТС</TabsTrigger>
        </TabsList>

        <TabsContent value="routes" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Route className="h-5 w-5 text-blue-600" />
                Статистика по маршрутам
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(routeStats)
                  .sort((a, b) => b[1].revenue - a[1].revenue)
                  .map(([routeName, stats]) => (
                    <div key={routeName} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <Route className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{routeName}</p>
                          <p className="text-sm text-slate-500">{stats.trips} рейсов</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-center">
                          <p className="text-sm text-slate-500">Пассажиры</p>
                          <p className="font-medium">{stats.passengers}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-slate-500">Выручка</p>
                          <p className="font-medium text-green-600">{stats.revenue.toLocaleString('ru-RU')} ₽</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="drivers" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Статистика по водителям
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(driverStats)
                  .sort((a, b) => b[1].revenue - a[1].revenue)
                  .map(([driverName, stats]) => (
                    <div key={driverName} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-green-700">
                            {driverName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{driverName}</p>
                          <p className="text-sm text-slate-500">{stats.trips} рейсов</p>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-slate-500">Выручка</p>
                        <p className="font-medium text-green-600">{stats.revenue.toLocaleString('ru-RU')} ₽</p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vehicles" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Bus className="h-5 w-5 text-blue-600" />
                Статистика по транспортным средствам
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockVehicles
                  .filter(v => v.status === 'Активен')
                  .map(vehicle => {
                    const vehicleTrips = mockAssignments.filter(
                      a => a.vehicleId === vehicle.id && a.status === 'Завершен'
                    );
                    const vehicleRevenue = vehicleTrips.reduce((sum, a) => sum + (a.revenue || 0), 0);
                    
                    return (
                      <div key={vehicle.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                            <Bus className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-medium">{vehicle.licensePlate}</p>
                            <p className="text-sm text-slate-500">{vehicle.model}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="text-center">
                            <p className="text-sm text-slate-500">Пробег</p>
                            <p className="font-medium">{vehicle.mileage.toLocaleString('ru-RU')} км</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-slate-500">Рейсов</p>
                            <p className="font-medium">{vehicleTrips.length}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-slate-500">Выручка</p>
                            <p className="font-medium text-green-600">{vehicleRevenue.toLocaleString('ru-RU')} ₽</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* График загрузки */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            Загрузка по дням недели
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between h-48 gap-4">
            {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day, index) => {
              const height = [70, 85, 75, 90, 80, 60, 45][index];
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-blue-500 rounded-t-md transition-all hover:bg-blue-600"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-sm text-slate-600">{day}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
