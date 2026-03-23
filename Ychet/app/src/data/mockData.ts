import type { Vehicle, Driver, Route, RouteAssignment, Maintenance, DashboardStats } from '@/types';

export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    licensePlate: 'А123БВ777',
    model: 'ГАЗель Next',
    brand: 'ГАЗ',
    year: 2022,
    capacity: 16,
    fuelType: 'Дизель',
    status: 'Активен',
    mileage: 45000,
    lastServiceDate: '2024-12-15',
    nextServiceDate: '2025-02-15',
    driverId: '1',
    driverName: 'Иванов Петр Сергеевич',
    routeId: '1',
    routeName: 'Центр - Аэропорт'
  },
  {
    id: '2',
    licensePlate: 'В456ГД799',
    model: 'ПАЗ-3205',
    brand: 'ПАЗ',
    year: 2021,
    capacity: 25,
    fuelType: 'Дизель',
    status: 'Активен',
    mileage: 78000,
    lastServiceDate: '2024-11-20',
    nextServiceDate: '2025-01-20',
    driverId: '2',
    driverName: 'Петров Алексей Владимирович',
    routeId: '2',
    routeName: 'Север - Юг'
  },
  {
    id: '3',
    licensePlate: 'Е789ЖЗ197',
    model: 'ЛиАЗ-5292',
    brand: 'ЛиАЗ',
    year: 2023,
    capacity: 35,
    fuelType: 'Газ',
    status: 'Активен',
    mileage: 32000,
    lastServiceDate: '2024-12-01',
    nextServiceDate: '2025-03-01',
    driverId: '3',
    driverName: 'Сидоров Михаил Андреевич',
    routeId: '3',
    routeName: 'Восток - Запад'
  },
  {
    id: '4',
    licensePlate: 'К012ЛМ777',
    model: 'МАЗ-206',
    brand: 'МАЗ',
    year: 2020,
    capacity: 30,
    fuelType: 'Дизель',
    status: 'На обслуживании',
    mileage: 95000,
    lastServiceDate: '2024-12-20',
    nextServiceDate: '2025-01-10',
    driverId: '4',
    driverName: 'Козлов Дмитрий Иванович'
  },
  {
    id: '5',
    licensePlate: 'Н345ОП799',
    model: 'КАвЗ-4235',
    brand: 'КАвЗ',
    year: 2022,
    capacity: 22,
    fuelType: 'Бензин',
    status: 'Активен',
    mileage: 56000,
    lastServiceDate: '2024-11-10',
    nextServiceDate: '2025-02-10',
    driverId: '5',
    driverName: 'Новиков Сергей Петрович',
    routeId: '4',
    routeName: 'Микрорайон - Центр'
  },
  {
    id: '6',
    licensePlate: 'Р678СТ197',
    model: 'НефАЗ-5299',
    brand: 'НефАЗ',
    year: 2023,
    capacity: 40,
    fuelType: 'Гибрид',
    status: 'Активен',
    mileage: 28000,
    lastServiceDate: '2024-12-10',
    nextServiceDate: '2025-03-10',
    driverId: '6',
    driverName: 'Морозов Андрей Викторович',
    routeId: '5',
    routeName: 'Кольцевая'
  },
  {
    id: '7',
    licensePlate: 'У901ФХ777',
    model: 'Волгабус-5270',
    brand: 'Волгабус',
    year: 2021,
    capacity: 28,
    fuelType: 'Газ',
    status: 'В ремонте',
    mileage: 82000,
    lastServiceDate: '2024-10-15',
    nextServiceDate: '2025-01-15'
  },
  {
    id: '8',
    licensePlate: 'Ч234ЦЧ799',
    model: 'ГАЗель City',
    brand: 'ГАЗ',
    year: 2024,
    capacity: 18,
    fuelType: 'Электро',
    status: 'Активен',
    mileage: 12000,
    lastServiceDate: '2024-12-25',
    nextServiceDate: '2025-06-25',
    driverId: '7',
    driverName: 'Волков Игорь Дмитриевич',
    routeId: '1',
    routeName: 'Центр - Аэропорт'
  }
];

export const mockDrivers: Driver[] = [
  {
    id: '1',
    fullName: 'Иванов Петр Сергеевич',
    phone: '+7 (999) 123-45-67',
    licenseNumber: '77 12 123456',
    licenseCategory: 'D, DE',
    licenseExpiry: '2027-05-15',
    experience: 12,
    status: 'Активен',
    vehicleId: '1',
    vehiclePlate: 'А123БВ777'
  },
  {
    id: '2',
    fullName: 'Петров Алексей Владимирович',
    phone: '+7 (999) 234-56-78',
    licenseNumber: '77 13 234567',
    licenseCategory: 'D',
    licenseExpiry: '2026-08-20',
    experience: 8,
    status: 'Активен',
    vehicleId: '2',
    vehiclePlate: 'В456ГД799'
  },
  {
    id: '3',
    fullName: 'Сидоров Михаил Андреевич',
    phone: '+7 (999) 345-67-89',
    licenseNumber: '77 14 345678',
    licenseCategory: 'D, DE',
    licenseExpiry: '2028-03-10',
    experience: 15,
    status: 'Активен',
    vehicleId: '3',
    vehiclePlate: 'Е789ЖЗ197'
  },
  {
    id: '4',
    fullName: 'Козлов Дмитрий Иванович',
    phone: '+7 (999) 456-78-90',
    licenseNumber: '77 15 456789',
    licenseCategory: 'D',
    licenseExpiry: '2026-11-25',
    experience: 6,
    status: 'Активен',
    vehicleId: '4',
    vehiclePlate: 'К012ЛМ777'
  },
  {
    id: '5',
    fullName: 'Новиков Сергей Петрович',
    phone: '+7 (999) 567-89-01',
    licenseNumber: '77 16 567890',
    licenseCategory: 'D',
    licenseExpiry: '2027-07-30',
    experience: 10,
    status: 'Активен',
    vehicleId: '5',
    vehiclePlate: 'Н345ОП799'
  },
  {
    id: '6',
    fullName: 'Морозов Андрей Викторович',
    phone: '+7 (999) 678-90-12',
    licenseNumber: '77 17 678901',
    licenseCategory: 'D, DE',
    licenseExpiry: '2028-01-15',
    experience: 18,
    status: 'Активен',
    vehicleId: '6',
    vehiclePlate: 'Р678СТ197'
  },
  {
    id: '7',
    fullName: 'Волков Игорь Дмитриевич',
    phone: '+7 (999) 789-01-23',
    licenseNumber: '77 18 789012',
    licenseCategory: 'D',
    licenseExpiry: '2027-09-05',
    experience: 7,
    status: 'Активен',
    vehicleId: '8',
    vehiclePlate: 'Ч234ЦЧ799'
  },
  {
    id: '8',
    fullName: 'Лебедев Николай Сергеевич',
    phone: '+7 (999) 890-12-34',
    licenseNumber: '77 19 890123',
    licenseCategory: 'D',
    licenseExpiry: '2026-12-20',
    experience: 5,
    status: 'В отпуске'
  }
];

export const mockRoutes: Route[] = [
  {
    id: '1',
    name: 'Центр - Аэропорт',
    startPoint: 'Пл. Революции',
    endPoint: 'Аэропорт Шереметьево',
    distance: 35,
    estimatedTime: 60,
    stops: [
      { id: '1', name: 'Пл. Революции', order: 1, latitude: 55.756, longitude: 37.617 },
      { id: '2', name: 'Тверская улица', order: 2, latitude: 55.765, longitude: 37.605 },
      { id: '3', name: 'Ленинградский проспект', order: 3, latitude: 55.775, longitude: 37.585 },
      { id: '4', name: 'МКАД', order: 4, latitude: 55.895, longitude: 37.525 },
      { id: '5', name: 'Аэропорт Шереметьево', order: 5, latitude: 55.973, longitude: 37.413 }
    ],
    status: 'Активен',
    vehicleCount: 2,
    schedule: [
      { dayOfWeek: 1, departureTime: '06:00', arrivalTime: '07:00' },
      { dayOfWeek: 1, departureTime: '08:00', arrivalTime: '09:00' },
      { dayOfWeek: 1, departureTime: '10:00', arrivalTime: '11:00' },
      { dayOfWeek: 2, departureTime: '06:00', arrivalTime: '07:00' },
      { dayOfWeek: 2, departureTime: '08:00', arrivalTime: '09:00' },
      { dayOfWeek: 2, departureTime: '10:00', arrivalTime: '11:00' }
    ]
  },
  {
    id: '2',
    name: 'Север - Юг',
    startPoint: 'Медведково',
    endPoint: 'Бирюлево',
    distance: 28,
    estimatedTime: 75,
    stops: [
      { id: '6', name: 'Медведково', order: 1, latitude: 55.885, longitude: 37.661 },
      { id: '7', name: 'ВДНХ', order: 2, latitude: 55.821, longitude: 37.641 },
      { id: '8', name: 'Проспект Мира', order: 3, latitude: 55.781, longitude: 37.633 },
      { id: '9', name: 'Таганская', order: 4, latitude: 55.739, longitude: 37.654 },
      { id: '10', name: 'Бирюлево', order: 5, latitude: 55.593, longitude: 37.669 }
    ],
    status: 'Активен',
    vehicleCount: 1,
    schedule: [
      { dayOfWeek: 1, departureTime: '07:00', arrivalTime: '08:15' },
      { dayOfWeek: 1, departureTime: '09:00', arrivalTime: '10:15' },
      { dayOfWeek: 1, departureTime: '17:00', arrivalTime: '18:15' }
    ]
  },
  {
    id: '3',
    name: 'Восток - Запад',
    startPoint: 'Новокосино',
    endPoint: 'Можайский район',
    distance: 32,
    estimatedTime: 80,
    stops: [
      { id: '11', name: 'Новокосино', order: 1, latitude: 55.745, longitude: 37.865 },
      { id: '12', name: 'Курский вокзал', order: 2, latitude: 55.757, longitude: 37.661 },
      { id: '13', name: 'Парк Победы', order: 3, latitude: 55.736, longitude: 37.518 },
      { id: '14', name: 'Можайский район', order: 4, latitude: 55.723, longitude: 37.395 }
    ],
    status: 'Активен',
    vehicleCount: 1,
    schedule: [
      { dayOfWeek: 1, departureTime: '06:30', arrivalTime: '07:50' },
      { dayOfWeek: 1, departureTime: '08:30', arrivalTime: '09:50' },
      { dayOfWeek: 1, departureTime: '18:00', arrivalTime: '19:20' }
    ]
  },
  {
    id: '4',
    name: 'Микрорайон - Центр',
    startPoint: 'Бутово',
    endPoint: 'Красная площадь',
    distance: 22,
    estimatedTime: 50,
    stops: [
      { id: '15', name: 'Бутово', order: 1, latitude: 55.548, longitude: 37.563 },
      { id: '16', name: 'Улица Академика Янгеля', order: 2, latitude: 55.596, longitude: 37.601 },
      { id: '17', name: 'Нахимовский проспект', order: 3, latitude: 55.662, longitude: 37.605 },
      { id: '18', name: 'Красная площадь', order: 4, latitude: 55.754, longitude: 37.620 }
    ],
    status: 'Активен',
    vehicleCount: 1,
    schedule: [
      { dayOfWeek: 1, departureTime: '07:00', arrivalTime: '07:50' },
      { dayOfWeek: 1, departureTime: '08:00', arrivalTime: '08:50' },
      { dayOfWeek: 1, departureTime: '18:30', arrivalTime: '19:20' }
    ]
  },
  {
    id: '5',
    name: 'Кольцевая',
    startPoint: 'Метро Тушинская',
    endPoint: 'Метро Тушинская',
    distance: 45,
    estimatedTime: 120,
    stops: [
      { id: '19', name: 'Тушинская', order: 1, latitude: 55.826, longitude: 37.437 },
      { id: '20', name: 'Щукинская', order: 2, latitude: 55.809, longitude: 37.464 },
      { id: '21', name: 'Октябрьское поле', order: 3, latitude: 55.794, longitude: 37.493 },
      { id: '22', name: 'Полежаевская', order: 4, latitude: 55.777, longitude: 37.519 },
      { id: '23', name: 'Беговая', order: 5, latitude: 55.773, longitude: 37.545 },
      { id: '24', name: 'Улица 1905 года', order: 6, latitude: 55.765, longitude: 37.556 },
      { id: '25', name: 'Баррикадная', order: 7, latitude: 55.761, longitude: 37.581 },
      { id: '26', name: 'Пушкинская', order: 8, latitude: 55.765, longitude: 37.608 },
      { id: '27', name: 'Тургеневская', order: 9, latitude: 55.765, longitude: 37.636 },
      { id: '28', name: 'Тушинская', order: 10, latitude: 55.826, longitude: 37.437 }
    ],
    status: 'Активен',
    vehicleCount: 1,
    schedule: [
      { dayOfWeek: 1, departureTime: '06:00', arrivalTime: '08:00' },
      { dayOfWeek: 1, departureTime: '09:00', arrivalTime: '11:00' },
      { dayOfWeek: 1, departureTime: '12:00', arrivalTime: '14:00' }
    ]
  }
];

export const mockAssignments: RouteAssignment[] = [
  {
    id: '1',
    vehicleId: '1',
    vehiclePlate: 'А123БВ777',
    driverId: '1',
    driverName: 'Иванов Петр Сергеевич',
    routeId: '1',
    routeName: 'Центр - Аэропорт',
    date: '2025-01-31',
    startTime: '06:00',
    endTime: '14:00',
    status: 'Завершен',
    passengersCount: 145,
    revenue: 21750
  },
  {
    id: '2',
    vehicleId: '2',
    vehiclePlate: 'В456ГД799',
    driverId: '2',
    driverName: 'Петров Алексей Владимирович',
    routeId: '2',
    routeName: 'Север - Юг',
    date: '2025-01-31',
    startTime: '07:00',
    status: 'В пути',
    passengersCount: 89,
    revenue: 13350
  },
  {
    id: '3',
    vehicleId: '3',
    vehiclePlate: 'Е789ЖЗ197',
    driverId: '3',
    driverName: 'Сидоров Михаил Андреевич',
    routeId: '3',
    routeName: 'Восток - Запад',
    date: '2025-01-31',
    startTime: '06:30',
    endTime: '15:30',
    status: 'Завершен',
    passengersCount: 210,
    revenue: 31500
  },
  {
    id: '4',
    vehicleId: '5',
    vehiclePlate: 'Н345ОП799',
    driverId: '5',
    driverName: 'Новиков Сергей Петрович',
    routeId: '4',
    routeName: 'Микрорайон - Центр',
    date: '2025-01-31',
    startTime: '07:00',
    status: 'В пути',
    passengersCount: 67,
    revenue: 10050
  },
  {
    id: '5',
    vehicleId: '6',
    vehiclePlate: 'Р678СТ197',
    driverId: '6',
    driverName: 'Морозов Андрей Викторович',
    routeId: '5',
    routeName: 'Кольцевая',
    date: '2025-01-31',
    startTime: '06:00',
    status: 'В пути',
    passengersCount: 156,
    revenue: 23400
  },
  {
    id: '6',
    vehicleId: '8',
    vehiclePlate: 'Ч234ЦЧ799',
    driverId: '7',
    driverName: 'Волков Игорь Дмитриевич',
    routeId: '1',
    routeName: 'Центр - Аэропорт',
    date: '2025-01-31',
    startTime: '10:00',
    status: 'В пути',
    passengersCount: 42,
    revenue: 6300
  },
  {
    id: '7',
    vehicleId: '1',
    vehiclePlate: 'А123БВ777',
    driverId: '1',
    driverName: 'Иванов Петр Сергеевич',
    routeId: '1',
    routeName: 'Центр - Аэропорт',
    date: '2025-01-31',
    startTime: '16:00',
    status: 'Запланирован'
  },
  {
    id: '8',
    vehicleId: '2',
    vehiclePlate: 'В456ГД799',
    driverId: '2',
    driverName: 'Петров Алексей Владимирович',
    routeId: '2',
    routeName: 'Север - Юг',
    date: '2025-01-31',
    startTime: '17:00',
    status: 'Запланирован'
  }
];

export const mockMaintenance: Maintenance[] = [
  {
    id: '1',
    vehicleId: '4',
    vehiclePlate: 'К012ЛМ777',
    type: 'ТО',
    description: 'Плановое техническое обслуживание, замена масла и фильтров',
    date: '2024-12-20',
    cost: 15000,
    serviceCenter: 'ООО "Автосервис"',
    nextServiceDate: '2025-03-20',
    nextServiceMileage: 100000
  },
  {
    id: '2',
    vehicleId: '7',
    vehiclePlate: 'У901ФХ777',
    type: 'Ремонт',
    description: 'Замена сцепления, ремонт КПП',
    date: '2025-01-05',
    cost: 45000,
    serviceCenter: 'ООО "Трансремонт"',
    nextServiceDate: '2025-02-05'
  },
  {
    id: '3',
    vehicleId: '1',
    vehiclePlate: 'А123БВ777',
    type: 'ТО',
    description: 'Плановое ТО-2',
    date: '2024-12-15',
    cost: 12000,
    serviceCenter: 'ООО "Автосервис"',
    nextServiceDate: '2025-02-15',
    nextServiceMileage: 50000
  },
  {
    id: '4',
    vehicleId: '3',
    vehiclePlate: 'Е789ЖЗ197',
    type: 'Диагностика',
    description: 'Компьютерная диагностика двигателя',
    date: '2024-12-01',
    cost: 3000,
    serviceCenter: 'ООО "Диагностика"',
    nextServiceDate: '2025-03-01'
  },
  {
    id: '5',
    vehicleId: '6',
    vehiclePlate: 'Р678СТ197',
    type: 'Шиномонтаж',
    description: 'Замена резины на зимнюю, балансировка',
    date: '2024-11-15',
    cost: 8000,
    serviceCenter: 'ООО "Шиномонтаж"',
    nextServiceDate: '2025-04-15'
  }
];

export const dashboardStats: DashboardStats = {
  totalVehicles: 8,
  activeVehicles: 5,
  totalDrivers: 8,
  activeDrivers: 7,
  totalRoutes: 5,
  activeRoutes: 5,
  todayTrips: 8,
  todayRevenue: 106350,
  maintenanceRequired: 2
};
