// Типы данных для системы учета транспортных средств

export interface Vehicle {
  id: string;
  licensePlate: string;
  model: string;
  brand: string;
  year: number;
  capacity: number;
  fuelType: 'Бензин' | 'Дизель' | 'Электро' | 'Гибрид' | 'Газ';
  status: 'Активен' | 'На обслуживании' | 'В ремонте' | 'Списан';
  mileage: number;
  lastServiceDate: string;
  nextServiceDate: string;
  driverId?: string;
  driverName?: string;
  routeId?: string;
  routeName?: string;
}

export interface Driver {
  id: string;
  fullName: string;
  phone: string;
  licenseNumber: string;
  licenseCategory: string;
  licenseExpiry: string;
  experience: number;
  status: 'Активен' | 'В отпуске' | 'Больничный' | 'Уволен';
  vehicleId?: string;
  vehiclePlate?: string;
}

export interface Route {
  id: string;
  name: string;
  startPoint: string;
  endPoint: string;
  distance: number;
  estimatedTime: number;
  stops: RouteStop[];
  status: 'Активен' | 'Приостановлен' | 'Закрыт';
  vehicleCount: number;
  schedule: RouteSchedule[];
}

export interface RouteStop {
  id: string;
  name: string;
  order: number;
  latitude: number;
  longitude: number;
}

export interface RouteSchedule {
  dayOfWeek: number;
  departureTime: string;
  arrivalTime: string;
}

export interface RouteAssignment {
  id: string;
  vehicleId: string;
  vehiclePlate: string;
  driverId: string;
  driverName: string;
  routeId: string;
  routeName: string;
  date: string;
  startTime: string;
  endTime?: string;
  status: 'Запланирован' | 'В пути' | 'Завершен' | 'Отменен';
  passengersCount?: number;
  revenue?: number;
}

export interface Maintenance {
  id: string;
  vehicleId: string;
  vehiclePlate: string;
  type: 'ТО' | 'Ремонт' | 'Диагностика' | 'Шиномонтаж';
  description: string;
  date: string;
  cost: number;
  serviceCenter: string;
  nextServiceDate?: string;
  nextServiceMileage?: number;
}

export interface DashboardStats {
  totalVehicles: number;
  activeVehicles: number;
  totalDrivers: number;
  activeDrivers: number;
  totalRoutes: number;
  activeRoutes: number;
  todayTrips: number;
  todayRevenue: number;
  maintenanceRequired: number;
}

export type ViewType = 'dashboard' | 'vehicles' | 'drivers' | 'routes' | 'assignments' | 'maintenance' | 'reports';
