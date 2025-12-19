// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ArrowLeft, Eye, Trash2, Search, Calendar } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Card, CardContent } from '@/components/ui/card';
// import { toast } from 'sonner';
// import { Module2Snapshot } from '@/types';
// import ConfirmDialog from '@/components/ui/ConfirmDialog';

// const Module2Listing: React.FC = () => {
//   const navigate = useNavigate();
//   const [snapshots, setSnapshots] = useState<Module2Snapshot[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
//   const [deleteId, setDeleteId] = useState<string | null>(null);

//   useEffect(() => {
//     const stored = localStorage.getItem('berry_module2');
//     if (stored) {
//       const data = JSON.parse(stored);
//       if (data.snapshots) setSnapshots(data.snapshots);
//     }
//   }, []);

//   const filteredSnapshots = snapshots
//     .filter(s => {
//       if (!searchTerm) return true;
//       return new Date(s.createdAt).toLocaleString().includes(searchTerm);
//     })
//     .sort((a, b) => {
//       const dateA = new Date(a.createdAt).getTime();
//       const dateB = new Date(b.createdAt).getTime();
//       return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
//     });

//   const deleteSnapshot = (id: string) => {
//     const updated = snapshots.filter(s => s.id !== id);
//     setSnapshots(updated);

//     const stored = localStorage.getItem('berry_module2');
//     if (stored) {
//       const data = JSON.parse(stored);
//       data.snapshots = updated;
//       localStorage.setItem('berry_module2', JSON.stringify(data));
//     }

//     setDeleteId(null);
//     toast.success('Snapshot deleted');
//   };

//   const loadSnapshot = (snapshot: Module2Snapshot) => {
//     const stored = localStorage.getItem('berry_module2');
//     if (stored) {
//       const data = JSON.parse(stored);
//       data.cards = snapshot.cards;
//       localStorage.setItem('berry_module2', JSON.stringify(data));
//     }
//     toast.success('Snapshot loaded');
//     navigate('/module2');
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center gap-4">
//         <Link to="/module2">
//           <Button variant="ghost" size="icon">
//             <ArrowLeft className="h-5 w-5" />
//           </Button>
//         </Link>
//         <h1 className="text-2xl font-display font-bold">Card Snapshots</h1>
//       </div>

//       <div className="flex flex-wrap gap-3">
//         <div className="relative flex-1 min-w-[200px]">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//           <Input
//             placeholder="Search by date..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="pl-9"
//           />
//         </div>
//         <Button
//           variant="outline"
//           onClick={() => setSortOrder(o => o === 'desc' ? 'asc' : 'desc')}
//         >
//           <Calendar className="mr-2 h-4 w-4" />
//           {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
//         </Button>
//       </div>

//       {filteredSnapshots.length === 0 ? (
//         <Card className="glass-card">
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground">No snapshots found.</p>
//             <Link to="/module2">
//               <Button variant="link" className="mt-2">Go back to Module 2</Button>
//             </Link>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="space-y-3">
//           {filteredSnapshots.map((snapshot) => {
//             const pricedCount = snapshot.cards.filter(c => c.currentPrice !== null).length;

//             return (
//               <Card key={snapshot.id} className="glass-card">
//                 <CardContent className="py-4">
//                   <div className="flex items-center justify-between">
//                     <div className="flex-1">
//                       <p className="font-medium">
//                         {pricedCount} / {snapshot.cards.length} cards priced
//                       </p>
//                       <p className="text-sm text-muted-foreground">
//                         {new Date(snapshot.createdAt).toLocaleString()}
//                       </p>
//                     </div>
//                     <div className="flex gap-2">
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => loadSnapshot(snapshot)}
//                       >
//                         <Eye className="mr-2 h-4 w-4" />
//                         Load
//                       </Button>
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         className="text-destructive"
//                         onClick={() => setDeleteId(snapshot.id)}
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </Button>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       )}

//       <ConfirmDialog
//         open={!!deleteId}
//         onOpenChange={(open) => !open && setDeleteId(null)}
//         title="Delete Snapshot?"
//         description="This action cannot be undone."
//         confirmLabel="Delete"
//         onConfirm={() => deleteId && deleteSnapshot(deleteId)}
//         variant="destructive"
//       />
//     </div>
//   );
// };

// export default Module2Listing;





import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, Trash2, Search, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Module2Snapshot } from '@/types';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import api from '@/services/api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const fetchModule2Data = async () => {
  const { data } = await api.get('/module2');
  return data.data;
};

const updateModule2Data = async (updatedData: any) => {
  const { data } = await api.post('/module2', updatedData);
  return data.data;
};

const Module2Listing: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ['module2Data'], queryFn: fetchModule2Data });
  const mutation = useMutation({
    mutationFn: updateModule2Data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['module2Data'] });
    },
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const snapshots: Module2Snapshot[] = data?.snapshots || [];

  const filteredSnapshots = useMemo(() => snapshots
    .filter(s => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return s.name.toLowerCase().includes(term) || new Date(s.createdAt).toLocaleString().toLowerCase().includes(term);
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    }), [snapshots, searchTerm, sortOrder]);

  const deleteSnapshot = (id: string) => {
    const updatedSnapshots = snapshots.filter(s => s._id !== id);
    mutation.mutate({ ...data, snapshots: updatedSnapshots });
    setDeleteId(null);
    toast.info('Deleting snapshot...');
  };

  const loadSnapshot = (snapshot: Module2Snapshot) => {
    mutation.mutate({ ...data, cards: snapshot.cards });
    toast.success('Snapshot loaded');
    navigate('/module2');
  };

  if (isLoading) return <div className="flex justify-center items-center h-full"><div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (error) return <div className="text-destructive text-center">An error occurred: {error.message}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/module2"><Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button></Link>
        <h1 className="text-2xl font-display font-bold">Card Snapshots (Module 2)</h1>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name or date..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-9" />
        </div>
        <Button variant="outline" onClick={() => setSortOrder(o => o === 'desc' ? 'asc' : 'desc')}>
          <Calendar className="mr-2 h-4 w-4" />
          {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
        </Button>
      </div>

      {filteredSnapshots.length === 0 ? (
        <Card className="glass-card"><CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No snapshots found.</p>
          <Link to="/module2"><Button variant="link" className="mt-2">Go back to Module 2</Button></Link>
        </CardContent></Card>
      ) : (
        <div className="space-y-3">
          {filteredSnapshots.map((snapshot) => {
            const pricedCount = snapshot.cards.filter(c => c.currentPrice !== null).length;
            return (
              <Card key={snapshot._id} className="glass-card">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-bold">{snapshot.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">{new Date(snapshot.createdAt).toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{pricedCount} / {snapshot.cards.length} cards priced</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => loadSnapshot(snapshot)}><Eye className="mr-2 h-4 w-4" />Load</Button>
                      <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteId(snapshot._id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <ConfirmDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)} title="Delete Snapshot?" description="This action cannot be undone." confirmLabel="Delete" onConfirm={() => deleteId && deleteSnapshot(deleteId)} variant="destructive" />
    </div>
  );
};

export default Module2Listing;