// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ArrowLeft, Eye, Trash2, Search, Calendar } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Card, CardContent } from '@/components/ui/card';
// import { toast } from 'sonner';
// import { Module1Snapshot } from '@/types';
// import ConfirmDialog from '@/components/ui/ConfirmDialog';
// import { cn } from '@/lib/utils';

// const Module1Listing: React.FC = () => {
//   const navigate = useNavigate();
//   const [snapshots, setSnapshots] = useState<Module1Snapshot[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
//   const [deleteId, setDeleteId] = useState<string | null>(null);

//   useEffect(() => {
//     const stored = localStorage.getItem('berry_module1');
//     if (stored) {
//       const data = JSON.parse(stored);
//       if (data.snapshots) setSnapshots(data.snapshots);
//     }
//   }, []);

//   const filteredSnapshots = snapshots
//     .filter(s => {
//       if (!searchTerm) return true;
//       return s.grandTotal.toString().includes(searchTerm) ||
//         new Date(s.createdAt).toLocaleString().includes(searchTerm);
//     })
//     .sort((a, b) => {
//       const dateA = new Date(a.createdAt).getTime();
//       const dateB = new Date(b.createdAt).getTime();
//       return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
//     });

//   const deleteSnapshot = (id: string) => {
//     const updated = snapshots.filter(s => s.id !== id);
//     setSnapshots(updated);

//     const stored = localStorage.getItem('berry_module1');
//     if (stored) {
//       const data = JSON.parse(stored);
//       data.snapshots = updated;
//       localStorage.setItem('berry_module1', JSON.stringify(data));
//     }

//     setDeleteId(null);
//     toast.success('Snapshot deleted');
//   };

//   const loadSnapshot = (snapshot: Module1Snapshot) => {
//     const stored = localStorage.getItem('berry_module1');
//     if (stored) {
//       const data = JSON.parse(stored);
//       data.currentRun = snapshot.digits;
//       localStorage.setItem('berry_module1', JSON.stringify(data));
//     }
//     toast.success('Snapshot loaded into current run');
//     navigate('/module1');
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center gap-4">
//         <Link to="/module1">
//           <Button variant="ghost" size="icon">
//             <ArrowLeft className="h-5 w-5" />
//           </Button>
//         </Link>
//         <h1 className="text-2xl font-display font-bold">Saved Snapshots</h1>
//       </div>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-3">
//         <div className="relative flex-1 min-w-[200px]">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//           <Input
//             placeholder="Search by total or date..."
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

//       {/* Snapshots List */}
//       {filteredSnapshots.length === 0 ? (
//         <Card className="glass-card">
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground">No snapshots found.</p>
//             <Link to="/module1">
//               <Button variant="link" className="mt-2">Go back to Module 1</Button>
//             </Link>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="space-y-3">
//           {filteredSnapshots.map((snapshot) => (
//             <Card key={snapshot.id} className="glass-card">
//               <CardContent className="py-4">
//                 <div className="flex items-center justify-between">
//                   <div className="flex-1">
//                     <div className="flex items-center gap-3">
//                       <span className={cn(
//                         'text-xl font-bold',
//                         snapshot.grandTotal >= 0 ? 'text-success' : 'text-destructive'
//                       )}>
//                         {snapshot.grandTotal >= 0 ? '+' : ''}{snapshot.grandTotal.toLocaleString()}
//                       </span>
//                       <span className="text-sm text-muted-foreground">Grand Total</span>
//                     </div>
//                     <p className="text-sm text-muted-foreground mt-1">
//                       {new Date(snapshot.createdAt).toLocaleString()}
//                     </p>
//                     <p className="text-xs text-muted-foreground">
//                       {snapshot.digits.filter(d => d.entries.length > 0).length} active digits,{' '}
//                       {snapshot.digits.reduce((sum, d) => sum + d.entries.length, 0)} entries
//                     </p>
//                   </div>
//                   <div className="flex gap-2">
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => loadSnapshot(snapshot)}
//                     >
//                       <Eye className="mr-2 h-4 w-4" />
//                       Load
//                     </Button>
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       className="text-destructive"
//                       onClick={() => setDeleteId(snapshot.id)}
//                     >
//                       <Trash2 className="h-4 w-4" />
//                     </Button>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}

//       {/* Delete Confirmation */}
//       <ConfirmDialog
//         open={!!deleteId}
//         onOpenChange={(open) => !open && setDeleteId(null)}
//         title="Delete Snapshot?"
//         description="This action cannot be undone. The snapshot will be permanently deleted."
//         confirmLabel="Delete"
//         onConfirm={() => deleteId && deleteSnapshot(deleteId)}
//         variant="destructive"
//       />
//     </div>
//   );
// };

// export default Module1Listing;


import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, Trash2, Search, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Module1Snapshot } from '@/types';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import api from '@/services/api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const fetchModule1Data = async () => {
  const { data } = await api.get('/module1');
  return data.data;
};

const updateModule1Data = async (updatedData: any) => {
  const { data } = await api.post('/module1', updatedData);
  return data.data;
};

const Module1Listing: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ['module1Data'], queryFn: fetchModule1Data });
  const mutation = useMutation({
    mutationFn: updateModule1Data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['module1Data'] });
    },
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const snapshots: Module1Snapshot[] = data?.snapshots || [];

  const filteredSnapshots = useMemo(() => snapshots
    .filter(s => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return s.name.toLowerCase().includes(term) ||
        s.grandTotal.toString().includes(term) ||
        new Date(s.createdAt).toLocaleString().toLowerCase().includes(term);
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

  const loadSnapshot = (snapshotToLoad: Module1Snapshot) => {
    mutation.mutate({ ...data, currentRun: snapshotToLoad.digits });
    toast.success('Snapshot loaded into current run');
    navigate('/module1');
  };

  if (isLoading) return <div className="flex justify-center items-center h-full"><div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (error) return <div className="text-destructive text-center">An error occurred: {error.message}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/module1"><Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button></Link>
        <h1 className="text-2xl font-display font-bold">Saved Snapshots (Module 1)</h1>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name, total, or date..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-9" />
        </div>
        <Button variant="outline" onClick={() => setSortOrder(o => o === 'desc' ? 'asc' : 'desc')}>
          <Calendar className="mr-2 h-4 w-4" />
          {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
        </Button>
      </div>

      {filteredSnapshots.length === 0 ? (
        <Card className="glass-card"><CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No snapshots found.</p>
          <Link to="/module1"><Button variant="link" className="mt-2">Go back to Module 1</Button></Link>
        </CardContent></Card>
      ) : (
        <div className="space-y-3">
          {filteredSnapshots.map((snapshot) => (
            <Card key={snapshot._id} className="glass-card">
              <CardContent className="py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-bold">{snapshot.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{new Date(snapshot.createdAt).toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Grand Total: {snapshot.grandTotal >= 0 ? '+' : ''}{snapshot.grandTotal.toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => loadSnapshot(snapshot)}><Eye className="mr-2 h-4 w-4" />Load</Button>
                    <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteId(snapshot._id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)} title="Delete Snapshot?" description="This action cannot be undone." confirmLabel="Delete" onConfirm={() => deleteId && deleteSnapshot(deleteId)} variant="destructive" />
    </div>
  );
};

export default Module1Listing;