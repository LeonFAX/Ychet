import { useState } from 'react';
import { 
  Bus, 
  Plus, 
  Search, 
  MoreHorizontal,
  Edit,
  Trash2,
  Wrench,
  MapPin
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
import { mockVehicles } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function VehiclesView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredVehicles = mockVehicles.filter(vehicle => {
    const matchesSearch = 
      vehicle.licensePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (vehicle.driverName && vehicle.driverName.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Активен':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'На обслуживании':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'В ремонте':
        return 'bg-red-100 text-red-700 hover:bg-red-100';
      case 'Списан':
        return 'bg-slate-100 text-slate-700 hover:bg-slate-100';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getFuelTypeBadgeClass = (fuelType: string) => {
    switch (fuelType) {
      case 'Электро':
        return 'bg-emerald-100 text-emerald-700';
      case 'Гибрид':
        return 'bg-cyan-100 text-cyan-700';
      case 'Газ':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Транспортные средства</h1>
          <p className="text-slate-500 mt-1">Управление парком транспортных средств</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Добавить ТС
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Добавить транспортное средство</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Гос. номер</label>
                <Input placeholder="А123БВ777" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Марка</label>
                <Input placeholder="ГАЗ" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Модель</label>
                <Input placeholder="ГАЗель Next" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Год выпуска</label>
                <Input placeholder="2023" type="number" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Вместимость</label>
                <Input placeholder="16" type="number" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Тип топлива</label>
                <Input placeholder="Дизель" />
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
                placeholder="Поиск по номеру, модели, водителю..."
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
                <option value="Активен">Активен</option>
                <option value="На обслуживании">На обслуживании</option>
                <option value="В ремонте">В ремонте</option>
                <option value="Списан">Списан</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Таблица */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Bus className="h-5 w-5 text-blue-600" />
            Список транспортных средств
            <Badge variant="secondary" className="ml-2">
              {filteredVehicles.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Гос. номер</TableHead>
                  <TableHead>Марка / Модель</TableHead>
                  <TableHead>Год</TableHead>
                  <TableHead>Вместимость</TableHead>
                  <TableHead>Топливо</TableHead>
                  <TableHead>Пробег</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Водитель</TableHead>
                  <TableHead>Маршрут</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVehicles.map((vehicle) => (
                  <TableRow key={vehicle.id} className="hover:bg-slate-50">
                    <TableCell className="font-medium">{vehicle.licensePlate}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{vehicle.brand}</p>
                        <p className="text-sm text-slate-500">{vehicle.model}</p>
                      </div>
                    </TableCell>
                    <TableCell>{vehicle.year}</TableCell>
                    <TableCell>{vehicle.capacity} чел.</TableCell>
                    <TableCell>
                      <Badge className={cn(getFuelTypeBadgeClass(vehicle.fuelType))}>
                        {vehicle.fuelType}
                      </Badge>
                    </TableCell>
                    <TableCell>{vehicle.mileage.toLocaleString('ru-RU')} км</TableCell>
                    <TableCell>
                      <Badge className={cn(getStatusBadgeClass(vehicle.status))}>
                        {vehicle.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {vehicle.driverName ? (
                        <span className="text-sm">{vehicle.driverName}</span>
                      ) : (
                        <span className="text-sm text-slate-400">Не назначен</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {vehicle.routeName ? (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          <span className="text-sm">{vehicle.routeName}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-slate-400">-</span>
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
                          <DropdownMenuItem>
                            <Wrench className="mr-2 h-4 w-4" />
                            Записать на ТО
                          </DropdownMenuItem>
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
