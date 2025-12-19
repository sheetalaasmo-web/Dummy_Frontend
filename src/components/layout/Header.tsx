// import React from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { ArrowLeft, Bell, Sparkles } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { cn } from '@/lib/utils';

// interface HeaderProps {
//   title?: string;
//   showBack?: boolean;
// }

// const Header: React.FC<HeaderProps> = ({ title, showBack = true }) => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const isHome = location.pathname === '/';

//   const getPageTitle = () => {
//     if (title) return title;
//     const path = location.pathname;
//     if (path === '/') return 'Dashboard';
//     if (path.startsWith('/module1')) return 'Digit List';
//     if (path.startsWith('/module2')) return '220 Cards';
//     if (path.startsWith('/module3')) return 'Families';
//     if (path.startsWith('/settings')) return 'Settings';
//     if (path.startsWith('/users')) return 'User Management';
//     return 'Berry Casino';
//   };

//   return (
//     <header className="sticky top-0 z-40 glass-card border-b px-4 py-3 lg:px-6">
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           {/* Mobile back button */}
//           {showBack && !isHome && (
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={() => navigate(-1)}
//               className="lg:hidden h-9 w-9"
//               aria-label="Go back"
//             >
//               <ArrowLeft className="h-5 w-5" />
//             </Button>
//           )}

//           {/* Mobile logo (only on home) */}
//           {isHome && (
//             <div className="flex items-center gap-2 lg:hidden">
//               <Sparkles className="h-5 w-5 text-primary" />
//               <span className="font-display font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
//                 Berry Casino
//               </span>
//             </div>
//           )}

//           {/* Page title (desktop and internal pages on mobile) */}
//           {(!isHome || !showBack) && (
//             <h1 className={cn(
//               'font-display font-semibold text-lg',
//               isHome && 'hidden lg:block'
//             )}>
//               {getPageTitle()}
//             </h1>
//           )}
//         </div>

//         {/* Actions */}
//         <div className="flex items-center gap-2">
//           <Button variant="ghost" size="icon" className="h-9 w-9 relative">
//             <Bell className="h-5 w-5" />
//             <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full" />
//           </Button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;




import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ArrowLeft, Bell, Sparkles, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from '@/components/ui/separator';
import { useTheme } from '@/contexts/ThemeContext'; // Theme context को import करें

interface HeaderProps {
  title?: string;
  showBack?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, showBack = true }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [hasUnread, setHasUnread] = useState(true);

  // Theme context से state और function प्राप्त करें
  const { settings, updateTheme } = useTheme();

  const getPageTitle = () => {
    if (title) return title;
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.startsWith('/module1')) return 'Digit List';
    if (path.startsWith('/module2')) return '220 Cards';
    if (path.startsWith('/module3')) return 'Families';
    if (path.startsWith('/settings')) return 'Settings';
    if (path.startsWith('/users')) return 'User Management';
    return 'Berry Casino';
  };

  const handleBellClick = () => {
    setHasUnread(false);
  };

  // Theme बदलने के लिए function
  const toggleTheme = () => {
    updateTheme(settings.mode === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-40 glass-card border-b px-4 py-3 lg:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && !isHome && (
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="lg:hidden h-9 w-9" aria-label="Go back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}

          {isHome && (
            <div className="flex items-center gap-2 lg:hidden">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-display font-bold text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Berry Casino
              </span>
            </div>
          )}

          <h1 className={cn('font-display font-semibold text-lg', isHome && 'hidden lg:block')}>
            {getPageTitle()}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-9 w-9">
            {settings.mode === 'dark' ? (
              <Sun className="h-5 w-5 transition-transform duration-300 transform hover:rotate-45" />
            ) : (
              <Moon className="h-5 w-5 transition-transform duration-300 transform hover:rotate-[-15deg]" />
            )}
          </Button>

          {/* Notifications Popover */}
          <Popover onOpenChange={(open) => { if (open) handleBellClick() }}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 relative">
                <Bell className="h-5 w-5" />
                {hasUnread && (
                  <>
                    <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full animate-ping" />
                    <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full" />
                  </>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 mr-4 glass-card">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Notifications</h4>
                  <p className="text-sm text-muted-foreground">Here are your recent updates.</p>
                </div>
                <Separator />
                <div className="flex flex-col gap-1">
                  {/* Interactive Welcome Notification */}
                  <Link to="/" className="block p-2 rounded-md transition-colors hover:bg-muted/50">
                    <div className="grid grid-cols-[25px_1fr] items-start">
                      <span className="flex h-2 w-2 translate-y-1 rounded-full bg-primary" />
                      <div className="grid gap-1">
                        <p className="text-sm font-medium">Welcome</p>
                        <p className="text-sm text-muted-foreground">Explore the modules and manage your data.</p>
                      </div>
                    </div>
                  </Link>

                  <Separator className="my-1" />

                  {/* Interactive System Update Notification */}
                  <Link to="/settings" className="block p-2 rounded-md transition-colors hover:bg-muted/50">
                    <div className="grid grid-cols-[25px_1fr] items-start">
                      <span className="flex h-2 w-2 translate-y-1 rounded-full bg-accent" />
                      <div className="grid gap-1">
                        <p className="text-sm font-medium">System Update</p>
                        <p className="text-sm text-muted-foreground">All modules are now connected to the backend.</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
};

export default Header;  