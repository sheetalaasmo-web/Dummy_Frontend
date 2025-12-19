// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Grid3X3, LayoutGrid, Users, TrendingUp, Clock, ArrowRight } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { useAuth } from '@/contexts/AuthContext';
// import { Digit, ThreeDigitCard, Family, Module1Snapshot, Module2Snapshot, Module3Snapshot } from '@/types';

// interface ModuleStats {
//   module1: { activeDigits: number; grandTotal: number; lastSnapshot: string | null };
//   module2: { cardsWithPrice: number; totalCards: number; lastSnapshot: string | null };
//   module3: { familyCount: number; totalMembers: number; lastSnapshot: string | null };
// }

// const Dashboard: React.FC = () => {
//   const { user } = useAuth();
//   const [stats, setStats] = useState<ModuleStats>({
//     module1: { activeDigits: 0, grandTotal: 0, lastSnapshot: null },
//     module2: { cardsWithPrice: 0, totalCards: 0, lastSnapshot: null },
//     module3: { familyCount: 0, totalMembers: 0, lastSnapshot: null },
//   });

//   useEffect(() => {
//     // Load stats from localStorage
//     const module1Data = localStorage.getItem('berry_module1');
//     const module2Data = localStorage.getItem('berry_module2');
//     const module3Data = localStorage.getItem('berry_module3');

//     if (module1Data) {
//       const data = JSON.parse(module1Data);
//       const digits: Digit[] = data.currentRun || [];
//       const snapshots: Module1Snapshot[] = data.snapshots || [];
//       setStats(prev => ({
//         ...prev,
//         module1: {
//           activeDigits: digits.filter(d => d.entries.length > 0).length,
//           grandTotal: digits.reduce((sum, d) => sum + d.total, 0),
//           lastSnapshot: snapshots.length > 0 ? snapshots[snapshots.length - 1].createdAt : null,
//         },
//       }));
//     }

//     if (module2Data) {
//       const data = JSON.parse(module2Data);
//       const cards: ThreeDigitCard[] = data.cards || [];
//       const snapshots: Module2Snapshot[] = data.snapshots || [];
//       setStats(prev => ({
//         ...prev,
//         module2: {
//           cardsWithPrice: cards.filter(c => c.currentPrice !== null).length,
//           totalCards: cards.length,
//           lastSnapshot: snapshots.length > 0 ? snapshots[snapshots.length - 1].createdAt : null,
//         },
//       }));
//     }

//     if (module3Data) {
//       const data = JSON.parse(module3Data);
//       const families: Family[] = data.families || [];
//       const snapshots: Module3Snapshot[] = data.snapshots || [];
//       setStats(prev => ({
//         ...prev,
//         module3: {
//           familyCount: families.length,
//           totalMembers: families.reduce((sum, f) => sum + f.members.length, 0),
//           lastSnapshot: snapshots.length > 0 ? snapshots[snapshots.length - 1].createdAt : null,
//         },
//       }));
//     }
//   }, []);

//   const formatDate = (dateStr: string | null) => {
//     if (!dateStr) return 'No snapshots yet';
//     return new Date(dateStr).toLocaleString();
//   };

//   const statCards = [
//     {
//       title: 'Digit List',
//       icon: Grid3X3,
//       path: '/module1',
//       color: 'from-primary to-primary/70',
//       stats: [
//         { label: 'Active Digits', value: stats.module1.activeDigits },
//         { label: 'Grand Total', value: stats.module1.grandTotal.toLocaleString() },
//       ],
//       lastUpdate: stats.module1.lastSnapshot,
//     },
//     {
//       title: '220 Cards',
//       icon: LayoutGrid,
//       path: '/module2',
//       color: 'from-accent to-accent/70',
//       stats: [
//         { label: 'Priced Cards', value: `${stats.module2.cardsWithPrice}/${stats.module2.totalCards}` },
//         { label: 'Total Cards', value: stats.module2.totalCards },
//       ],
//       lastUpdate: stats.module2.lastSnapshot,
//     },
//     {
//       title: 'Families',
//       icon: Users,
//       path: '/module3',
//       color: 'from-success to-success/70',
//       stats: [
//         { label: 'Families', value: stats.module3.familyCount },
//         { label: 'Total Members', value: stats.module3.totalMembers },
//       ],
//       lastUpdate: stats.module3.lastSnapshot,
//     },
//   ];

//   return (
//     <div className="space-y-6">
//       {/* Welcome Banner */}
//       <Card className="glass-card overflow-hidden">
//         <div className="relative p-6 lg:p-8">
//           <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
//           <div className="relative">
//             <h2 className="text-2xl lg:text-3xl font-display font-bold mb-2">
//               Welcome back, <span className="text-primary">{user?.username}</span>!
//             </h2>
//             <p className="text-muted-foreground">
//               Here's an overview of your casino admin panel.
//             </p>
//           </div>
//         </div>
//       </Card>

//       {/* Module Stats Grid */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//         {statCards.map((card) => (
//           <Card key={card.path} className="glass-card card-hover group">
//             <CardHeader className="flex flex-row items-center justify-between pb-2">
//               <CardTitle className="text-sm font-medium text-muted-foreground">
//                 {card.title}
//               </CardTitle>
//               <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color}`}>
//                 <card.icon className="h-4 w-4 text-primary-foreground" />
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 {card.stats.map((stat, i) => (
//                   <div key={i} className="flex justify-between items-center">
//                     <span className="text-sm text-muted-foreground">{stat.label}</span>
//                     <span className="text-lg font-semibold">{stat.value}</span>
//                   </div>
//                 ))}
                
//                 <div className="flex items-center gap-1 text-xs text-muted-foreground pt-2 border-t border-border/50">
//                   <Clock className="h-3 w-3" />
//                   <span>{formatDate(card.lastUpdate)}</span>
//                 </div>
                
//                 <Link to={card.path}>
//                   <Button variant="ghost" className="w-full mt-2 group-hover:bg-primary/10">
//                     Open Module
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Button>
//                 </Link>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       {/* Quick Actions */}
//       <Card className="glass-card">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <TrendingUp className="h-5 w-5 text-primary" />
//             Quick Actions
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
//             <Link to="/module1">
//               <Button variant="outline" className="w-full justify-start">
//                 <Grid3X3 className="mr-2 h-4 w-4" />
//                 Add Digit Values
//               </Button>
//             </Link>
//             <Link to="/module2">
//               <Button variant="outline" className="w-full justify-start">
//                 <LayoutGrid className="mr-2 h-4 w-4" />
//                 Price Cards
//               </Button>
//             </Link>
//             <Link to="/module3">
//               <Button variant="outline" className="w-full justify-start">
//                 <Users className="mr-2 h-4 w-4" />
//                 Manage Families
//               </Button>
//             </Link>
//             <Link to="/settings">
//               <Button variant="outline" className="w-full justify-start">
//                 Customize Theme
//               </Button>
//             </Link>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Dashboard;




import React from 'react';
import { Link } from 'react-router-dom';
import { Grid3X3, LayoutGrid, Users, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import api from '@/services/api';
import { Digit, ThreeDigitCard, Family, Module1Snapshot, Module2Snapshot, Module3Snapshot } from '@/types';

// API से डेटा लाने के लिए अलग-अलग फंक्शन्स
const fetchModule1Data = async () => {
  const { data } = await api.get('/module1');
  return data.data;
};

const fetchModule2Data = async () => {
  const { data } = await api.get('/module2');
  return data.data;
};

const fetchModule3Data = async () => {
  const { data } = await api.get('/module3');
  return data.data;
};


const Dashboard: React.FC = () => {
  const { user } = useAuth();

  // तीनों मॉड्यूल के लिए TanStack Query का उपयोग करके डेटा फ़ेच करना
  const { data: module1Data, isLoading: isLoading1 } = useQuery({ queryKey: ['module1Data'], queryFn: fetchModule1Data });
  const { data: module2Data, isLoading: isLoading2 } = useQuery({ queryKey: ['module2Data'], queryFn: fetchModule2Data });
  const { data: module3Data, isLoading: isLoading3 } = useQuery({ queryKey: ['module3Data'], queryFn: fetchModule3Data });
  
  const isLoading = isLoading1 || isLoading2 || isLoading3;

  // लाइव डेटा से आँकड़ों की गणना करना
  const module1Stats = {
    activeDigits: module1Data?.currentRun?.filter((d: Digit) => d.entries.length > 0).length || 0,
    grandTotal: module1Data?.currentRun?.reduce((sum: number, d: Digit) => sum + d.total, 0) || 0,
    lastSnapshot: module1Data?.snapshots?.length > 0 ? module1Data.snapshots[module1Data.snapshots.length - 1].createdAt : null,
  };

  const module2Stats = {
    cardsWithPrice: module2Data?.cards?.filter((c: ThreeDigitCard) => c.currentPrice !== null && c.currentPrice !== 0).length || 0,
    totalCards: module2Data?.cards?.length || 0,
    lastSnapshot: module2Data?.snapshots?.length > 0 ? module2Data.snapshots[module2Data.snapshots.length - 1].createdAt : null,
  };
  
  const module3Stats = {
    familyCount: module3Data?.families?.length || 0,
    totalMembers: module3Data?.families?.reduce((sum: number, f: Family) => sum + f.members.length, 0) || 0,
    lastSnapshot: module3Data?.snapshots?.length > 0 ? module3Data.snapshots[module3Data.snapshots.length - 1].createdAt : null,
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'No snapshots yet';
    return new Date(dateStr).toLocaleString();
  };

  const statCards = [
    {
      title: 'Digit List',
      icon: Grid3X3,
      path: '/module1',
      color: 'from-primary to-primary/70',
      stats: [
        { label: 'Active Digits', value: module1Stats.activeDigits },
        { label: 'Grand Total', value: module1Stats.grandTotal.toLocaleString() },
      ],
      lastUpdate: module1Stats.lastSnapshot,
    },
    {
      title: '220 Cards',
      icon: LayoutGrid,
      path: '/module2',
      color: 'from-accent to-accent/70',
      stats: [
        { label: 'Priced Cards', value: `${module2Stats.cardsWithPrice}/${module2Stats.totalCards}` },
        { label: 'Total Cards', value: module2Stats.totalCards },
      ],
      lastUpdate: module2Stats.lastSnapshot,
    },
    {
      title: 'Families',
      icon: Users,
      path: '/module3',
      color: 'from-green-500 to-green-500/70',
      stats: [
        { label: 'Families', value: module3Stats.familyCount },
        { label: 'Total Members', value: module3Stats.totalMembers },
      ],
      lastUpdate: module3Stats.lastSnapshot,
    },
  ];

  if (isLoading) {
    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="glass-card overflow-hidden">
        <div className="relative p-6 lg:p-8">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
          <div className="relative">
            <h2 className="text-2xl lg:text-3xl font-display font-bold mb-2">
              Welcome back, <span className="text-primary">{user?.username}</span>!
            </h2>
            <p className="text-muted-foreground">
              Here's an overview of your casino admin panel.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card) => (
          <Card key={card.path} className="glass-card card-hover group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color}`}>
                <card.icon className="h-4 w-4 text-primary-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {card.stats.map((stat, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                    <span className="text-lg font-semibold">{stat.value}</span>
                  </div>
                ))}
                
                <div className="flex items-center gap-1 text-xs text-muted-foreground pt-2 border-t border-border/50">
                  <Clock className="h-3 w-3" />
                  <span>{formatDate(card.lastUpdate)}</span>
                </div>
                
                <Link to={card.path}>
                  <Button variant="ghost" className="w-full mt-2 group-hover:bg-primary/10">
                    Open Module
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/module1"><Button variant="outline" className="w-full justify-start"><Grid3X3 className="mr-2 h-4 w-4" />Add Digit Values</Button></Link>
            <Link to="/module2"><Button variant="outline" className="w-full justify-start"><LayoutGrid className="mr-2 h-4 w-4" />Price Cards</Button></Link>
            <Link to="/module3"><Button variant="outline" className="w-full justify-start"><Users className="mr-2 h-4 w-4" />Manage Families</Button></Link>
            <Link to="/settings"><Button variant="outline" className="w-full justify-start">Customize Theme</Button></Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Index page now simply renders the Dashboard
const Index: React.FC = () => {
    return <Dashboard />;
};

export default Index;