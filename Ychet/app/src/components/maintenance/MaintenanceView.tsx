import { useState } from 'react';
import { 
  Wrench, 
  Plus, 
  Search, 
  MoreHorizontal,
  Edit,
  Trash2,
  Bus,
  Calendar,
  Building2,
  FileText,
  AlertTriangle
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
import { mockMaintenance, mockVehicles } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function MaintenanceView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredMaintenance = mockMaintenance.filter(record => {
    const matchesSearch = 
      record.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.serviceCenter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === 'all' || record.type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  const getTypeBadgeClass = (type: string) => {
    switch (type) {
      case 'ТО':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'Ремонт':
        return 'bg-red-100 text-red-700 hover:bg-red-100';
      case 'Диагностика':
        return 'bg-purple-100 text-purple-700 hover:bg-purple-100';
      case 'Шиномонтаж':
        return 'bg-orange-100 text-orange-700 hover:bg-orange-100';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  // Получаем ТС, требующие обслуживания
  const vehiclesNeedingMaintenance = mockVehicles.filter(v => {
    const nextService = new Date(v.nextServiceDate);
    const now = new Date();
    const diffDays = Math.ceil((nextService.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && v.status === 'Активен';
  });

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Обслуживание</h1>
          <p className="text-slate-500 mt-1">Учет ТО и ремонтов транспортных средств</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Записать на ТО
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Записать на техническое обслуживание</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Транспортное средство</label>
                <select className="w-full px-3 py-2 border rounded-md text-sm">
                  <option value="">Выберите ТС</option>
                  {mockVehicles.map(v => (
                    <option key={v.id} value={v.id}>{v.licensePlate} - {v.model}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Тип обслуживания</label>
                <select className="w-full px-3 py-2 border rounded-md text-sm">
                  <option value="ТО">ТО</option>
                  <option value="Ремонт">Ремонт</option>
                  <option value="Диагностика">Диагностика</option>
                  <option value="Шиномонтаж">Шиномонтаж</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Дата</label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Стоимость</label>
                <Input placeholder="15000" type="number" />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="text-sm font-medium">Сервисный центр</label>
                <Input placeholder="ООО Автосервис" />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="text-sm font-medium">Описание работ</label>
                <textarea 
                  className="w-full px-3 py-2 border rounded-md text-sm min-h-[80px]"
                  placeholder="Описание выполненных работ..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline">Отмена</Button>
              <Button>Сохранить</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Требуется обслуживание */}
      {vehiclesNeedingMaintenance.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-5 w-5" />
              Приближается срок ТО
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {vehiclesNeedingMaintenance.map(vehicle => {
                const nextService = new Date(vehicle.nextServiceDate);
                const now = new Date();
                const diffDays = Math.ceil((nextService.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
                
                return (
                  <div key={vehicle.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-amber-200">
                    <Bus className="h-5 w-5 text-amber-600" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{vehicle.licensePlate}</p>
                      <p className="text-xs text-slate-500">{vehicle.model}</p>
                    </div>
                    <Badge className={cn(
                      diffDays <= 7 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {diffDays} дн.
                    </Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Фильтры и поиск */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Поиск по ТС, сервису, описанию..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm bg-white"
              >
                <option value="all">Все типы</option>
                <option value="ТО">ТО</option>
                <option value="Ремонт">Ремонт</option>
                <option value="Диагностика">Диагностика</option>
                <option value="Шиномонтаж">Шиномонтаж</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Таблица */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Wrench className="h-5 w-5 text-blue-600" />
            История обслуживания
            <Badge variant="secondary" className="ml-2">
              {filteredMaintenance.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Дата</TableHead>
                  <TableHead>ТС</TableHead>
                  <TableHead>Тип</TableHead>
                  <TableHead>Описание</TableHead>
                  <TableHead>Сервисный центр</TableHead>
                  <TableHead>Стоимость</TableHead>
                  <TableHead>Следующее ТО</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMaintenance.map((record) => (
                  <TableRow key={record.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        <span>{record.date}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Bus className="h-4 w-4 text-slate-400" />
                        <span className="font-medium">{record.vehiclePlate}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn(getTypeBadgeClass(record.type))}>
                        {record.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-start gap-2">
                        <FileText className="h-4 w-4 text-slate-400 mt-0.5" />
                        <span className="text-sm max-w-[200px] truncate">{record.description}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-slate-400" />
                        <span className="text-sm">{record.serviceCenter}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{record.cost.toLocaleString('ru-RU')} ₽</span>
                    </TableCell>
                    <TableCell>
                      {record.nextServiceDate ? (
                        <div className="text-sm">
                          <p>{record.nextServiceDate}</p>
                          {record.nextServiceMileage && (
                            <p className="text-slate-500">{record.nextServiceMileage.toLocaleString('ru-RU')} км</p>
                          )}
                        </div>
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
