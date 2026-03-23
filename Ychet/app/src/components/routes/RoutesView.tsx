import { useState } from 'react';
import { 
  Route, 
  Plus, 
  Search, 
  MoreHorizontal,
  Edit,
  Trash2,
  MapPin,
  Clock,
  Bus,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { mockRoutes } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function RoutesView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRoute, setExpandedRoute] = useState<string | null>(null);

  const filteredRoutes = mockRoutes.filter(route => {
    return route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           route.startPoint.toLowerCase().includes(searchQuery.toLowerCase()) ||
           route.endPoint.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Активен':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'Приостановлен':
        return 'bg-amber-100 text-amber-700 hover:bg-amber-100';
      case 'Закрыт':
        return 'bg-slate-100 text-slate-700 hover:bg-slate-100';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const toggleExpand = (routeId: string) => {
    setExpandedRoute(expandedRoute === routeId ? null : routeId);
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Маршруты</h1>
          <p className="text-slate-500 mt-1">Управление маршрутами и остановками</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Создать маршрут
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Создать новый маршрут</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Название маршрута</label>
                <Input placeholder="Например: Центр - Аэропорт" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Начальная точка</label>
                <Input placeholder="Откуда" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Конечная точка</label>
                <Input placeholder="Куда" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Расстояние (км)</label>
                <Input placeholder="25" type="number" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Время в пути (мин)</label>
                <Input placeholder="60" type="number" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline">Отмена</Button>
              <Button>Сохранить</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Поиск */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Поиск по названию, начальной или конечной точке..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Таблица маршрутов */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Route className="h-5 w-5 text-blue-600" />
            Список маршрутов
            <Badge variant="secondary" className="ml-2">
              {filteredRoutes.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10"></TableHead>
                  <TableHead>Название</TableHead>
                  <TableHead>Маршрут</TableHead>
                  <TableHead>Расстояние</TableHead>
                  <TableHead>Время</TableHead>
                  <TableHead>Остановки</TableHead>
                  <TableHead>ТС</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRoutes.map((route) => (
                  <>
                    <TableRow key={route.id} className="hover:bg-slate-50">
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => toggleExpand(route.id)}
                        >
                          {expandedRoute === route.id ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Button>
                      </TableCell>
                      <TableCell className="font-medium">{route.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-slate-400" />
                          <span className="text-sm">{route.startPoint}</span>
                          <span className="text-slate-400">→</span>
                          <span className="text-sm">{route.endPoint}</span>
                        </div>
                      </TableCell>
                      <TableCell>{route.distance} км</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-slate-400" />
                          <span>{route.estimatedTime} мин</span>
                        </div>
                      </TableCell>
                      <TableCell>{route.stops.length}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Bus className="h-4 w-4 text-slate-400" />
                          <span>{route.vehicleCount}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={cn(getStatusBadgeClass(route.status))}>
                          {route.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Редактировать
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <MapPin className="mr-2 h-4 w-4" />
                              Управление остановками
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Удалить
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                    {expandedRoute === route.id && (
                      <TableRow className="bg-slate-50">
                        <TableCell colSpan={9} className="p-4">
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium text-sm mb-2">Остановки на маршруте:</h4>
                              <div className="flex flex-wrap gap-2">
                                {route.stops.map((stop, index) => (
                                  <div key={stop.id} className="flex items-center">
                                    <Badge variant="outline" className="bg-white">
                                      {index + 1}. {stop.name}
                                    </Badge>
                                    {index < route.stops.length - 1 && (
                                      <span className="mx-2 text-slate-400">→</span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium text-sm mb-2">Расписание:</h4>
                              <div className="flex flex-wrap gap-2">
                                {route.schedule.slice(0, 5).map((sched, index) => (
                                  <Badge key={index} variant="secondary">
                                    {sched.departureTime}
                                  </Badge>
                                ))}
                                {route.schedule.length > 5 && (
                                  <Badge variant="secondary">+{route.schedule.length - 5}</Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
