import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import Header from './Header';
import Breadcrumbs from './Breadcrumbs';
import { cn } from '@/lib/utils';

const Layout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Desktop Sidebar */}
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      {/* Main Content */}
      <div className={cn(
        'flex-1 flex flex-col min-h-screen',
        'pb-24 lg:pb-0' // Bottom padding for mobile nav
      )}>
        <Header />
        
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <Breadcrumbs />
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
      
      {/* Mobile Bottom Nav */}
      <BottomNav />
    </div>
  );
};

export default Layout;
