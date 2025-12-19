import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const pathLabels: Record<string, string> = {
  '': 'Dashboard',
  'module1': 'Digit List',
  'module2': '220 Cards',
  'module3': 'Families',
  'settings': 'Settings',
  'users': 'User Management',
  'listing': 'Saved Records',
  'new': 'New',
  'edit': 'Edit',
};

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  if (pathSegments.length === 0) return null;

  const breadcrumbs = pathSegments.map((segment, index) => {
    const path = '/' + pathSegments.slice(0, index + 1).join('/');
    const label = pathLabels[segment] || segment;
    const isLast = index === pathSegments.length - 1;

    return { path, label, isLast };
  });

  return (
    <nav aria-label="Breadcrumb" className="hidden lg:flex items-center gap-1 text-sm text-muted-foreground mb-4">
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4" />
        <span>Home</span>
      </Link>
      
      {breadcrumbs.map(({ path, label, isLast }) => (
        <React.Fragment key={path}>
          <ChevronRight className="h-4 w-4" />
          {isLast ? (
            <span className="text-foreground font-medium">{label}</span>
          ) : (
            <Link
              to={path}
              className="hover:text-foreground transition-colors"
            >
              {label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
