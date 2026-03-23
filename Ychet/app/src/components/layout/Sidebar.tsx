import { 
  LayoutDashboard, 
  Bus, 
  Users, 
  MapPin, 
  Route, 
  BarChart3, 
  Settings,
  Wrench
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ViewType } from '@/types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  collapsed: boolean;
}

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Панель управления', icon: LayoutDashboard },
  { id: 'vehicles', label: 'Транспортные средства', icon: Bus },
  { id: 'drivers', label: 'Водители', icon: Users },
  { id: 'routes', label: 'Маршруты', icon: Route },
  { id: 'assignments', label: 'Назначения на маршруты', icon: MapPin },
  { id: 'maintenance', label: 'Обслуживание', icon: Wrench },
  { id: 'reports', label: 'Отчеты и аналитика', icon: BarChart3 },
];

export function Sidebar({ currentView, onViewChange, collapsed }: SidebarProps) {
  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen bg-slate-900 text-white transition-all duration-300 z-50",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center justify-center h-16 border-b border-slate-700">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Bus className="h-6 w-6 text-blue-400" />
            <span className="font-bold text-lg">Транспорт</span>
          </div>
        )}
        {collapsed && <Bus className="h-6 w-6 text-blue-400" />}
      </div>
      
      <nav className="p-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                isActive 
                  ? "bg-blue-600 text-white" 
                  : "text-slate-300 hover:bg-slate-800 hover:text-white",
                collapsed && "justify-center px-2"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={cn("h-5 w-5 flex-shrink-0", isActive && "text-white")} />
              {!collapsed && (
                <span className="text-sm font-medium truncate">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
        <button 
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all duration-200",
            collapsed && "justify-center"
          )}
          title={collapsed ? 'Настройки' : undefined}
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Настройки</span>}
        </button>
      </div>
    </aside>
  );
}
