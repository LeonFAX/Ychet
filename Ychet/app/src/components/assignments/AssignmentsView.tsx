import { useState } from 'react';
import { 
  MapPin, 
  Plus, 
  Search, 
  MoreHorizontal,
  Edit,
  Trash2,
  Bus,
  Users,
  Route,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Play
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
import { mockAssignments, mockVehicles, mockDrivers, mockRoutes } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function AssignmentsView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredAssignments = mockAssignments.filter(assignment => {
    const matchesSearch = 
      assignment.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.routeName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || assignment.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Запланирован':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'В пути':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'Завершен':
        return 'bg-slate-100 text-slate-700 hover:bg-slate-100';
      case 'Отменен':
        return 'bg-red-100 text-red-700 hover:bg-red-100';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Запланирован':
        return <Calendar className="h-4 w-4" />;
      case 'В пути':
        return <Play className="h-4 w-4" />;
      case 'Завершен':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'Отменен':
        return <XCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Назначения на маршруты</h1>
          <p className="text-slate-500 mt-1">Управление рейсами и назначениями</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Создать назначение
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Создать назначение на маршрут</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Транспортное средство</label>
                <select className="w-full px-3 py-2 border rounded-md text-sm">
                  <option value="">Выберите ТС</option>
                  {mockVehicles.filter(v => v.status === 'Активен').map(v => (
                    <option key={v.id} value={v.id}>{v.licensePlate} - {v.model}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Водитель</label>
                <select className="w-full px-3 py-2 border rounded-md text-sm">
                  <option value="">Выберите водителя</option>
                  {mockDrivers.filter(d => d.status === 'Активен').map(d => (
                    <option key={d.id} value={d.id}>{d.fullName}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Маршрут</label>
                <select className="w-full px-3 py-2 border rounded-md text-sm">
                  <option value="">Выберите маршрут</option>
                  {mockRoutes.filter(r => r.status === 'Активен').map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Дата</label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Время отправления</label>
                <Input type="time" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline">Отмена</Button>
              <Button>Сохранить</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Фильтры и поиск */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Поиск по ТС, водителю, маршруту..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm bg-white"
              >
                <option value="all">Все статусы</option>
                <option value="Запланирован">Запланирован</option>
                <option value="В пути">В пути</option>
                <option value="Завершен">Завершен</option>
                <option value="Отменен">Отменен</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Таблица */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            Список назначений
            <Badge variant="secondary" className="ml-2">
              {filteredAssignments.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Дата / Время</TableHead>
                  <TableHead>Транспортное средство</TableHead>
                  <TableHead>Водитель</TableHead>
                  <TableHead>Маршрут</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Пассажиры</TableHead>
                  <TableHead>Выручка</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAssignments.map((assignment) => (
                  <TableRow key={assignment.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div>
                        <p className="font-medium">{assignment.date}</p>
                        <div className="flex items-center gap-1 text-sm text-slate-500">
                          <Clock className="h-3 w-3" />
                          <span>{assignment.startTime}</span>
                          {assignment.endTime && (
                            <span> - {assignment.endTime}</span>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Bus className="h-4 w-4 text-slate-400" />
                        <span className="font-medium">{assignment.vehiclePlate}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-slate-400" />
                        <span>{assignment.driverName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Route className="h-4 w-4 text-slate-400" />
                        <span>{assignment.routeName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn(getStatusBadgeClass(assignment.status), "flex items-center gap-1")}>
                        {getStatusIcon(assignment.status)}
                        {assignment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {assignment.passengersCount ? (
                        <span>{assignment.passengersCount} чел.</span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {assignment.revenue ? (
                        <span className="font-medium">{assignment.revenue.toLocaleString('ru-RU')} ₽</span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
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
                          {assignment.status === 'Запланирован' && (
                            <DropdownMenuItem>
                              <Play className="mr-2 h-4 w-4" />
                              Начать рейс
                            </DropdownMenuItem>
                          )}
                          {assignment.status === 'В пути' && (
                            <DropdownMenuItem>
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                              Завершить рейс
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Удалить
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
