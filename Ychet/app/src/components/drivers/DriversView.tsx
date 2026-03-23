import { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  MoreHorizontal,
  Edit,
  Trash2,
  Phone,
  Award,
  Bus,
  Calendar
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
import { mockDrivers } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function DriversView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredDrivers = mockDrivers.filter(driver => {
    const matchesSearch = 
      driver.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery) ||
      driver.licenseNumber.includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || driver.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Активен':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'В отпуске':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'Больничный':
        return 'bg-amber-100 text-amber-700 hover:bg-amber-100';
      case 'Уволен':
        return 'bg-slate-100 text-slate-700 hover:bg-slate-100';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const isLicenseExpiringSoon = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const diffMonths = (expiry.getFullYear() - now.getFullYear()) * 12 + 
      (expiry.getMonth() - now.getMonth());
    return diffMonths <= 3 && diffMonths >= 0;
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Водители</h1>
          <p className="text-slate-500 mt-1">Управление водителями и их назначениями</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Добавить водителя
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Добавить водителя</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">ФИО</label>
                <Input placeholder="Иванов Иван Иванович" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Телефон</label>
                <Input placeholder="+7 (999) 123-45-67" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Номер ВУ</label>
                <Input placeholder="77 12 123456" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Категории</label>
                <Input placeholder="D, DE" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Срок действия ВУ</label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Стаж (лет)</label>
                <Input placeholder="5" type="number" />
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
                placeholder="Поиск по ФИО, телефону, номеру ВУ..."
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
                <option value="В отпуске">В отпуске</option>
                <option value="Больничный">Больничный</option>
                <option value="Уволен">Уволен</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Таблица */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Список водителей
            <Badge variant="secondary" className="ml-2">
              {filteredDrivers.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ФИО</TableHead>
                  <TableHead>Контакты</TableHead>
                  <TableHead>Водительское удостоверение</TableHead>
                  <TableHead>Стаж</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>ТС</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDrivers.map((driver) => (
                  <TableRow key={driver.id} className="hover:bg-slate-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-700">
                            {driver.fullName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium">{driver.fullName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-slate-400" />
                        <span className="text-sm">{driver.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">{driver.licenseNumber}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-500">Категории: {driver.licenseCategory}</span>
                          {isLicenseExpiringSoon(driver.licenseExpiry) && (
                            <Badge className="bg-amber-100 text-amber-700 text-xs">
                              <Calendar className="h-3 w-3 mr-1" />
                              Истекает
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{driver.experience} лет</TableCell>
                    <TableCell>
                      <Badge className={cn(getStatusBadgeClass(driver.status))}>
                        {driver.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {driver.vehiclePlate ? (
                        <div className="flex items-center gap-2">
                          <Bus className="h-4 w-4 text-slate-400" />
                          <span className="text-sm">{driver.vehiclePlate}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-slate-400">Не назначен</span>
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
                            <Bus className="mr-2 h-4 w-4" />
                            Назначить ТС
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
