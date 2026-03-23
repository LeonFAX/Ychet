import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { DashboardView } from '@/components/dashboard/DashboardView';
import { VehiclesView } from '@/components/vehicles/VehiclesView';
import { DriversView } from '@/components/drivers/DriversView';
import { RoutesView } from '@/components/routes/RoutesView';
import { AssignmentsView } from '@/components/assignments/AssignmentsView';
import { MaintenanceView } from '@/components/maintenance/MaintenanceView';
import { ReportsView } from '@/components/reports/ReportsView';
import type { ViewType } from '@/types';
import { cn } from '@/lib/utils';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'vehicles':
        return <VehiclesView />;
      case 'drivers':
        return <DriversView />;
      case 'routes':
        return <RoutesView />;
      case 'assignments':
        return <AssignmentsView />;
      case 'maintenance':
        return <MaintenanceView />;
      case 'reports':
        return <ReportsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        collapsed={sidebarCollapsed}
      />
      
      <div className={cn(
        "transition-all duration-300",
        sidebarCollapsed ? "ml-16" : "ml-64"
      )}>
        <Header 
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          sidebarCollapsed={sidebarCollapsed}
        />
        
        <main className="p-6">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;
