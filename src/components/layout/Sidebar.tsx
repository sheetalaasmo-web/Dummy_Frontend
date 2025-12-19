import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Grid3X3, 
  LayoutGrid, 
  Users, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();
  const { user, logout, canManageUsers } = useAuth();

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard', module: 'dashboard' },
    { path: '/module1', icon: Grid3X3, label: 'Digit List', module: 'module1' },
    { path: '/module2', icon: LayoutGrid, label: '220 Cards', module: 'module2' },
    { path: '/module3', icon: Users, label: 'Families', module: 'module3' },
    { path: '/settings', icon: Settings, label: 'Settings', module: 'settings' },
  ];

  if (canManageUsers()) {
    navItems.splice(4, 0, { path: '/users', icon: Shield, label: 'User Management', module: 'users' });
  }

  const NavItem = ({ path, icon: Icon, label }: { path: string; icon: React.ElementType; label: string }) => {
    const isActive = location.pathname === path || 
      (path !== '/' && location.pathname.startsWith(path));

    const content = (
      <NavLink
        to={path}
        className={cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
          'hover:bg-primary/10 group',
          isActive && 'bg-primary/20 text-primary neon-glow',
          !isActive && 'text-muted-foreground hover:text-foreground'
        )}
      >
        <Icon className={cn(
          'h-5 w-5 transition-transform duration-200',
          'group-hover:scale-110',
          isActive && 'text-primary'
        )} />
        {!isCollapsed && (
          <span className="font-medium truncate">{label}</span>
        )}
      </NavLink>
    );

    if (isCollapsed) {
      return (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" className="glass-card">
            {label}
          </TooltipContent>
        </Tooltip>
      );
    }

    return content;
  };

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col h-screen glass-card border-r transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-display font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Shiv
            </span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="h-8 w-8"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem key={item.path} {...item} />
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-3 border-t border-border/50">
        {!isCollapsed && user && (
          <div className="mb-3 px-3 py-2 rounded-lg bg-muted/50">
            <p className="text-sm font-medium truncate">{user.username}</p>
            <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
          </div>
        )}
        <Button
          variant="ghost"
          className={cn(
            'w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10',
            isCollapsed && 'justify-center px-0'
          )}
          onClick={logout}
        >
          <LogOut className="h-5 w-5" />
          {!isCollapsed && <span>Logout</span>}
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
