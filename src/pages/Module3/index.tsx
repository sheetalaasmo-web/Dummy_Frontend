// import React, { useState, useEffect, useCallback } from 'react';
// import { Link } from 'react-router-dom';
// import { Plus, Save, List, Users, DollarSign, Download } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
// import { Switch } from '@/components/ui/switch';
// import { toast } from 'sonner';
// import { Family, FamilyMember, BroadcastHistory, Module3Snapshot } from '@/types';
// import { generateId, seedFamilies } from '@/utils/seedData';
// import { useAutosave } from '@/hooks/useAutosave';
// import ConfirmDialog from '@/components/ui/ConfirmDialog';
// import HelpTooltip from '@/components/ui/HelpTooltip';
// import { cn } from '@/lib/utils';

// const Module3Page: React.FC = () => {
//   const [families, setFamilies] = useState<Family[]>(seedFamilies);
//   const [snapshots, setSnapshots] = useState<Module3Snapshot[]>([]);
//   const [selectedFamily, setSelectedFamily] = useState<Family | null>(null);
//   const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
//   const [showAddFamily, setShowAddFamily] = useState(false);
//   const [newFamilyName, setNewFamilyName] = useState('');
//   const [broadcastAmount, setBroadcastAmount] = useState('');
//   const [broadcastToAll, setBroadcastToAll] = useState(true);
//   const [showBulkAction, setShowBulkAction] = useState(false);
//   const [bulkAmount, setBulkAmount] = useState('');
//   const [selectedFamiliesForBulk, setSelectedFamiliesForBulk] = useState<string[]>([]);
//   const [deleteFamily, setDeleteFamily] = useState<string | null>(null);

//   // Load data
//   useEffect(() => {
//     const stored = localStorage.getItem('berry_module3');
//     if (stored) {
//       const data = JSON.parse(stored);
//       if (data.families) setFamilies(data.families);
//       if (data.snapshots) setSnapshots(data.snapshots);
//     }
//   }, []);

//   // Autosave
//   useAutosave({
//     data: { families, snapshots },
//     key: 'berry_module3',
//     delay: 500,
//   });

//   const addFamily = () => {
//     if (!newFamilyName.trim()) {
//       toast.error('Please enter a family name');
//       return;
//     }
//     const newFamily: Family = {
//       id: generateId(),
//       name: newFamilyName.trim(),
//       members: Array.from({ length: 8 }, (_, i) => ({
//         id: generateId(),
//         name: `Member ${i + 1}`,
//         balance: 0,
//       })),
//       broadcastHistory: [],
//       totalBalance: 0,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//     setFamilies(prev => [...prev, newFamily]);
//     setNewFamilyName('');
//     setShowAddFamily(false);
//     toast.success('Family created');
//   };

//   const handleDeleteFamily = (familyId: string) => {
//     setFamilies(prev => prev.filter(f => f.id !== familyId));
//     setDeleteFamily(null);
//     if (selectedFamily?.id === familyId) {
//       setSelectedFamily(null);
//     }
//     toast.success('Family deleted');
//   };

//   const broadcastToFamily = useCallback((familyId: string, amount: number, memberIds?: string[]) => {
//     setFamilies(prev => prev.map(f => {
//       if (f.id !== familyId) return f;

//       const affectedMembers = memberIds || f.members.map(m => m.id);
//       const newMembers = f.members.map(m => 
//         affectedMembers.includes(m.id) 
//           ? { ...m, balance: m.balance + amount }
//           : m
//       );

//       const historyEntry: BroadcastHistory = {
//         id: generateId(),
//         amount,
//         membersAffected: affectedMembers,
//         createdAt: new Date().toISOString(),
//       };

//       return {
//         ...f,
//         members: newMembers,
//         broadcastHistory: [...f.broadcastHistory, historyEntry],
//         totalBalance: newMembers.reduce((sum, m) => sum + m.balance, 0),
//         updatedAt: new Date().toISOString(),
//       };
//     }));
//   }, []);

//   const handleBroadcast = () => {
//     if (!selectedFamily || !broadcastAmount) return;
//     const amount = parseFloat(broadcastAmount);
//     if (isNaN(amount)) {
//       toast.error('Please enter a valid amount');
//       return;
//     }

//     if (broadcastToAll) {
//       broadcastToFamily(selectedFamily.id, amount);
//       toast.success(`₹${amount} added to all 8 members`);
//     } else if (selectedMember) {
//       broadcastToFamily(selectedFamily.id, amount, [selectedMember.id]);
//       toast.success(`₹${amount} added to ${selectedMember.name}`);
//     }

//     setBroadcastAmount('');
//     setSelectedMember(null);
//   };

//   const handleBulkAction = () => {
//     if (selectedFamiliesForBulk.length === 0 || !bulkAmount) {
//       toast.error('Select families and enter an amount');
//       return;
//     }
//     const amount = parseFloat(bulkAmount);
//     if (isNaN(amount)) {
//       toast.error('Please enter a valid amount');
//       return;
//     }

//     selectedFamiliesForBulk.forEach(familyId => {
//       broadcastToFamily(familyId, amount);
//     });

//     toast.success(`₹${amount} added to ${selectedFamiliesForBulk.length} families`);
//     setBulkAmount('');
//     setSelectedFamiliesForBulk([]);
//     setShowBulkAction(false);
//   };

//   const updateMemberName = (familyId: string, memberId: string, name: string) => {
//     setFamilies(prev => prev.map(f => {
//       if (f.id !== familyId) return f;
//       return {
//         ...f,
//         members: f.members.map(m => m.id === memberId ? { ...m, name } : m),
//         updatedAt: new Date().toISOString(),
//       };
//     }));
//   };

//   const updateFamilyName = (familyId: string, name: string) => {
//     setFamilies(prev => prev.map(f => 
//       f.id === familyId ? { ...f, name, updatedAt: new Date().toISOString() } : f
//     ));
//   };

//   const saveSnapshot = () => {
//     const snapshot: Module3Snapshot = {
//       id: generateId(),
//       families: JSON.parse(JSON.stringify(families)),
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//     setSnapshots(prev => [...prev, snapshot]);
//     toast.success('Snapshot saved!');
//   };

//   const exportData = () => {
//     const data = { families, snapshots };
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `module3-export-${new Date().toISOString().split('T')[0]}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//     toast.success('Data exported');
//   };

//   // Update selected family when families change
//   useEffect(() => {
//     if (selectedFamily) {
//       const updated = families.find(f => f.id === selectedFamily.id);
//       if (updated) setSelectedFamily(updated);
//     }
//   }, [families, selectedFamily]);

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div className="flex items-center gap-2">
//           <h1 className="text-2xl font-display font-bold">Families</h1>
//           <HelpTooltip content="Create families with 8 members each. Add amount to one member and it broadcasts to all members automatically (toggle to change)." />
//         </div>
//         <div className="flex flex-wrap gap-2">
//           <Link to="/module3/listing">
//             <Button variant="outline" size="sm">
//               <List className="mr-2 h-4 w-4" />
//               Records
//             </Button>
//           </Link>
//           <Button variant="outline" size="sm" onClick={() => setShowBulkAction(true)}>
//             <DollarSign className="mr-2 h-4 w-4" />
//             Bulk Action
//           </Button>
//           <Button variant="outline" size="sm" onClick={() => setShowAddFamily(true)}>
//             <Plus className="mr-2 h-4 w-4" />
//             Add Family
//           </Button>
//           <Button variant="outline" size="sm" onClick={exportData}>
//             <Download className="mr-2 h-4 w-4" />
//             Export
//           </Button>
//         </div>
//       </div>

//       {/* Save Snapshot */}
//       <Button onClick={saveSnapshot} className="btn-berry">
//         <Save className="mr-2 h-4 w-4" />
//         Save Snapshot
//       </Button>

//       {/* Families Grid */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//         {families.map((family) => (
//           <Card 
//             key={family.id} 
//             className={cn(
//               'glass-card card-hover cursor-pointer',
//               selectedFamily?.id === family.id && 'ring-2 ring-primary'
//             )}
//             onClick={() => setSelectedFamily(family)}
//           >
//             <CardHeader className="pb-2">
//               <div className="flex items-center justify-between">
//                 <CardTitle className="text-lg">{family.name}</CardTitle>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="text-destructive"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setDeleteFamily(family.id);
//                   }}
//                 >
//                   Delete
//                 </Button>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="flex items-center gap-2 mb-3">
//                 <Users className="h-4 w-4 text-muted-foreground" />
//                 <span className="text-sm text-muted-foreground">
//                   {family.members.length} members
//                 </span>
//               </div>
//               <div className="p-3 rounded-lg bg-muted/50">
//                 <p className="text-sm text-muted-foreground">Total Balance</p>
//                 <p className={cn(
//                   'text-xl font-bold',
//                   family.totalBalance >= 0 ? 'text-success' : 'text-destructive'
//                 )}>
//                   ₹{family.totalBalance.toLocaleString()}
//                 </p>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       {families.length === 0 && (
//         <Card className="glass-card">
//           <CardContent className="py-12 text-center">
//             <p className="text-muted-foreground">No families yet. Create one to get started.</p>
//           </CardContent>
//         </Card>
//       )}

//       {/* Family Detail Dialog */}
//       <Dialog open={!!selectedFamily} onOpenChange={(open) => !open && setSelectedFamily(null)}>
//         <DialogContent className="glass-card max-w-2xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle className="text-2xl font-display flex items-center gap-2">
//               <Input
//                 value={selectedFamily?.name || ''}
//                 onChange={(e) => selectedFamily && updateFamilyName(selectedFamily.id, e.target.value)}
//                 className="text-xl font-bold bg-transparent border-none p-0 h-auto"
//               />
//             </DialogTitle>
//           </DialogHeader>

//           {selectedFamily && (
//             <div className="space-y-6">
//               {/* Broadcast Controls */}
//               <Card className="bg-muted/30">
//                 <CardContent className="py-4">
//                   <div className="flex flex-wrap gap-4 items-end">
//                     <div className="flex-1 min-w-[150px]">
//                       <Label>Amount (₹)</Label>
//                       <Input
//                         type="number"
//                         placeholder="Enter amount"
//                         value={broadcastAmount}
//                         onChange={(e) => setBroadcastAmount(e.target.value)}
//                       />
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <Switch
//                         id="broadcastAll"
//                         checked={broadcastToAll}
//                         onCheckedChange={setBroadcastToAll}
//                       />
//                       <Label htmlFor="broadcastAll">Broadcast to All</Label>
//                     </div>
//                     <Button onClick={handleBroadcast} className="btn-berry">
//                       <DollarSign className="mr-2 h-4 w-4" />
//                       Add Amount
//                     </Button>
//                   </div>
//                   {!broadcastToAll && (
//                     <p className="text-sm text-muted-foreground mt-2">
//                       Click on a member below to select, then add amount.
//                     </p>
//                   )}
//                 </CardContent>
//               </Card>

//               {/* Members Grid */}
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//                 {selectedFamily.members.map((member) => (
//                   <button
//                     key={member.id}
//                     onClick={() => !broadcastToAll && setSelectedMember(
//                       selectedMember?.id === member.id ? null : member
//                     )}
//                     className={cn(
//                       'p-3 rounded-lg text-left transition-all',
//                       'border bg-muted/30 hover:bg-muted/50',
//                       selectedMember?.id === member.id && 'ring-2 ring-primary'
//                     )}
//                   >
//                     <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mb-2">
//                       <span className="font-bold text-primary">
//                         {member.name.charAt(0)}
//                       </span>
//                     </div>
//                     <Input
//                       value={member.name}
//                       onChange={(e) => {
//                         e.stopPropagation();
//                         updateMemberName(selectedFamily.id, member.id, e.target.value);
//                       }}
//                       onClick={(e) => e.stopPropagation()}
//                       className="text-sm bg-transparent border-none p-0 h-auto mb-1"
//                     />
//                     <p className={cn(
//                       'text-lg font-bold',
//                       member.balance >= 0 ? 'text-success' : 'text-destructive'
//                     )}>
//                       ₹{member.balance.toLocaleString()}
//                     </p>
//                   </button>
//                 ))}
//               </div>

//               {/* Family Total */}
//               <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
//                 <p className="text-sm text-muted-foreground">Family Total</p>
//                 <p className="text-3xl font-display font-bold text-primary">
//                   ₹{selectedFamily.totalBalance.toLocaleString()}
//                 </p>
//               </div>

//               {/* Broadcast History */}
//               {selectedFamily.broadcastHistory.length > 0 && (
//                 <div>
//                   <p className="text-sm font-medium mb-2">Recent Broadcasts</p>
//                   <div className="max-h-32 overflow-y-auto space-y-1">
//                     {selectedFamily.broadcastHistory.slice(-5).reverse().map((entry) => (
//                       <div key={entry.id} className="flex justify-between text-sm p-2 rounded bg-muted/30">
//                         <span className={entry.amount >= 0 ? 'text-success' : 'text-destructive'}>
//                           {entry.amount >= 0 ? '+' : ''}₹{entry.amount} 
//                           <span className="text-muted-foreground ml-1">
//                             ({entry.membersAffected.length} members)
//                           </span>
//                         </span>
//                         <span className="text-muted-foreground">
//                           {new Date(entry.createdAt).toLocaleString()}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setSelectedFamily(null)}>Close</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Add Family Dialog */}
//       <Dialog open={showAddFamily} onOpenChange={setShowAddFamily}>
//         <DialogContent className="glass-card">
//           <DialogHeader>
//             <DialogTitle>Create New Family</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div>
//               <Label htmlFor="familyName">Family Name</Label>
//               <Input
//                 id="familyName"
//                 value={newFamilyName}
//                 onChange={(e) => setNewFamilyName(e.target.value)}
//                 placeholder="e.g., Royal Berry Family"
//               />
//             </div>
//             <p className="text-sm text-muted-foreground">
//               8 members will be created automatically. You can rename them later.
//             </p>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setShowAddFamily(false)}>Cancel</Button>
//             <Button onClick={addFamily} className="btn-berry">Create Family</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Bulk Action Dialog */}
//       <Dialog open={showBulkAction} onOpenChange={setShowBulkAction}>
//         <DialogContent className="glass-card">
//           <DialogHeader>
//             <DialogTitle>Bulk Action</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div>
//               <Label>Select Families</Label>
//               <div className="grid grid-cols-2 gap-2 mt-2">
//                 {families.map((family) => (
//                   <button
//                     key={family.id}
//                     onClick={() => setSelectedFamiliesForBulk(prev => 
//                       prev.includes(family.id)
//                         ? prev.filter(id => id !== family.id)
//                         : [...prev, family.id]
//                     )}
//                     className={cn(
//                       'p-2 rounded border text-left text-sm',
//                       selectedFamiliesForBulk.includes(family.id)
//                         ? 'bg-primary/20 border-primary'
//                         : 'bg-muted/30 border-border'
//                     )}
//                   >
//                     {family.name}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <Label htmlFor="bulkAmount">Amount (₹)</Label>
//               <Input
//                 id="bulkAmount"
//                 type="number"
//                 value={bulkAmount}
//                 onChange={(e) => setBulkAmount(e.target.value)}
//                 placeholder="Amount to add to all selected families"
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setShowBulkAction(false)}>Cancel</Button>
//             <Button onClick={handleBulkAction} className="btn-berry">Apply to Selected</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Delete Confirmation */}
//       <ConfirmDialog
//         open={!!deleteFamily}
//         onOpenChange={(open) => !open && setDeleteFamily(null)}
//         title="Delete Family?"
//         description="This action cannot be undone. All member data will be lost."
//         confirmLabel="Delete"
//         onConfirm={() => deleteFamily && handleDeleteFamily(deleteFamily)}
//         variant="destructive"
//       />
//     </div>
//   );
// };

// export default Module3Page;









import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Save, List, Users, DollarSign, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Family, FamilyMember, Module3Snapshot } from '@/types';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import HelpTooltip from '@/components/ui/HelpTooltip';
import { cn } from '@/lib/utils';
import api from '@/services/api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const fetchModule3Data = async () => {
  const { data } = await api.get('/module3');
  return data.data;
};

const updateModule3Data = async (updatedData: any) => {
  const { data } = await api.post('/module3', updatedData);
  return data.data;
};

const Module3Page: React.FC = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ['module3Data'], queryFn: fetchModule3Data });
  const mutation = useMutation({
    mutationFn: updateModule3Data,
    onSuccess: () => {
      toast.success("Changes saved successfully!");
      queryClient.invalidateQueries({ queryKey: ['module3Data'] });
    },
    onError: (err) => {
      toast.error("Failed to save data: " + err.message);
    }
  });

  const [selectedFamily, setSelectedFamily] = useState<Family | null>(null);
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [showAddFamily, setShowAddFamily] = useState(false);
  const [newFamilyName, setNewFamilyName] = useState('');
  const [broadcastAmount, setBroadcastAmount] = useState('');
  const [broadcastToAll, setBroadcastToAll] = useState(true);
  const [deleteFamilyId, setDeleteFamilyId] = useState<string | null>(null);
  const [showSnapshotDialog, setShowSnapshotDialog] = useState(false);
  const [snapshotName, setSnapshotName] = useState('');

  const families: Family[] = data?.families || [];
  const snapshots: Module3Snapshot[] = data?.snapshots || [];

  const handleUpdate = (updatedFamilies: Family[], updatedSnapshots: Module3Snapshot[] = snapshots) => {
    mutation.mutate({ ...data, families: updatedFamilies, snapshots: updatedSnapshots });
  };

  const addFamily = () => {
    if (!newFamilyName.trim()) {
      toast.error('Please enter a family name');
      return;
    }
    const newFamily = {
      name: newFamilyName.trim(),
      members: Array.from({ length: 8 }, (_, i) => ({ name: `Member ${i + 1}`, balance: 0 })),
      broadcastHistory: [], totalBalance: 0,
    };
    handleUpdate([...families, newFamily]);
    setNewFamilyName('');
    setShowAddFamily(false);
    toast.info('Creating family...');
  };

  const handleDeleteFamily = (familyId: string) => {
    const updatedFamilies = families.filter(f => f._id !== familyId);
    handleUpdate(updatedFamilies);
    setDeleteFamilyId(null);
    if (selectedFamily?._id === familyId) setSelectedFamily(null);
    toast.info('Deleting family...');
  };

  const handleBroadcast = () => {
    if (!selectedFamily || !broadcastAmount) return;
    const amount = parseFloat(broadcastAmount);
    if (isNaN(amount)) {
      toast.error('Please enter a valid amount');
      return;
    }

    let affectedMemberIds: string[] = [];
    if (broadcastToAll) {
      affectedMemberIds = selectedFamily.members.map(m => m._id);
      toast.info(`Broadcasting ₹${amount} to all members...`);
    } else if (selectedMember) {
      affectedMemberIds = [selectedMember._id];
      toast.info(`Adding ₹${amount} to ${selectedMember.name}...`);
    } else {
      toast.error("Please select a member to add amount to.");
      return;
    }

    const updatedFamilies = families.map(f => {
      if (f._id !== selectedFamily._id) return f;
      const newMembers = f.members.map(m => affectedMemberIds.includes(m._id) ? { ...m, balance: m.balance + amount } : m);
      const newHistory = { amount, membersAffected: affectedMemberIds, createdAt: new Date().toISOString() };
      return { ...f, members: newMembers, broadcastHistory: [...f.broadcastHistory, newHistory], totalBalance: newMembers.reduce((sum, m) => sum + m.balance, 0), updatedAt: new Date().toISOString() };
    });

    handleUpdate(updatedFamilies);
    setBroadcastAmount('');
    setSelectedMember(null);
  };

  const updateMemberName = (familyId: string, memberId: string, newName: string) => {
    const updatedFamilies = families.map(f => {
      if (f._id !== familyId) return f;
      return { ...f, members: f.members.map(m => m._id === memberId ? { ...m, name: newName } : m) };
    });
    handleUpdate(updatedFamilies);
  };

  const updateFamilyName = (familyId: string, newName: string) => {
    const updatedFamilies = families.map(f => f._id === familyId ? { ...f, name: newName } : f);
    handleUpdate(updatedFamilies);
  };

  const saveSnapshot = () => {
    if (!snapshotName.trim()) {
      toast.error("Please enter a name for the snapshot.");
      return;
    }
    const newSnapshot = { name: snapshotName, families: JSON.parse(JSON.stringify(families)), createdAt: new Date().toISOString() };
    handleUpdate(families, [...snapshots, newSnapshot]);
    setSnapshotName('');
    setShowSnapshotDialog(false);
    toast.info('Saving snapshot...');
  };

  useEffect(() => {
    if (selectedFamily) {
      const updated = families.find(f => f._id === selectedFamily._id);
      setSelectedFamily(updated || null);
    }
  }, [families, selectedFamily]);

  useEffect(() => {
    if (!broadcastToAll && selectedFamily) {
      // If switching to single member mode, clear selection
      setSelectedMember(null);
    }
  }, [broadcastToAll, selectedFamily]);

  if (isLoading) return <div className="flex justify-center items-center h-full"><div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (error) return <div className="text-destructive text-center">An error occurred: {error.message}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2"><h1 className="text-2xl font-display font-bold">Families</h1><HelpTooltip content="Create families with 8 members each. Broadcast amounts to members." /></div>
        <div className="flex flex-wrap gap-2"><Link to="/module3/listing"><Button variant="outline" size="sm"><List className="mr-2 h-4 w-4" />Records</Button></Link><Button variant="outline" size="sm" onClick={() => setShowAddFamily(true)}><Plus className="mr-2 h-4 w-4" />Add Family</Button></div>
      </div>

      <Button onClick={() => setShowSnapshotDialog(true)} className="btn-berry" disabled={mutation.isPending}><Save className="mr-2 h-4 w-4" />{mutation.isPending ? 'Saving...' : 'Save Snapshot'}</Button>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {families.map((family) => (
          <Card key={family._id} className={cn('glass-card card-hover cursor-pointer', selectedFamily?._id === family._id && 'ring-2 ring-primary')} onClick={() => setSelectedFamily(family)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">{family.name}</CardTitle>
              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={(e) => { e.stopPropagation(); setDeleteFamilyId(family._id); }}><Trash2 className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-3"><Users className="h-4 w-4 text-muted-foreground" /><span className="text-sm text-muted-foreground">{family.members.length} members</span></div>
              <div className="p-3 rounded-lg bg-muted/50"><p className="text-sm text-muted-foreground">Total Balance</p><p className={cn('text-xl font-bold', family.totalBalance >= 0 ? 'text-success' : 'text-destructive')}>₹{family.totalBalance.toLocaleString()}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      {families.length === 0 && (
        <Card className="glass-card"><CardContent className="py-12 text-center"><p className="text-muted-foreground">No families yet. Create one to get started.</p></CardContent></Card>
      )}

      <Sheet open={!!selectedFamily} onOpenChange={(open) => { if (!open) setSelectedFamily(null); }}>
        <SheetContent className="glass-card w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader><SheetTitle className="text-2xl font-display">
            <Input value={selectedFamily?.name || ''} onChange={(e) => selectedFamily && updateFamilyName(selectedFamily._id, e.target.value)} className="text-2xl font-display font-bold bg-transparent border-none p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0" />
          </SheetTitle></SheetHeader>
          {selectedFamily && (<div className="space-y-6 py-6">
            <Card className="bg-muted/30"><CardContent className="py-4">
              <div className="flex flex-wrap gap-4 items-end">
                <div className="flex-1 min-w-[150px]"><Label>Amount (₹)</Label><Input type="number" placeholder="Enter amount" value={broadcastAmount} onChange={(e) => setBroadcastAmount(e.target.value)} /></div>
                <div className="flex items-center gap-2"><Switch id="broadcastAll" checked={broadcastToAll} onCheckedChange={setBroadcastToAll} /><Label htmlFor="broadcastAll">Broadcast to All</Label></div>
                <Button onClick={handleBroadcast} className="btn-berry"><DollarSign className="mr-2 h-4 w-4" />Add Amount</Button>
              </div>
              {!broadcastToAll && (<p className="text-sm text-muted-foreground mt-2">Click on a member below to select, then add amount.</p>)}
            </CardContent></Card>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {selectedFamily.members.map((member) => (
                <button key={member._id} onClick={() => !broadcastToAll && setSelectedMember(selectedMember?._id === member._id ? null : member)} className={cn('p-3 rounded-lg text-left transition-all', 'border bg-background/50 hover:bg-muted/50', !broadcastToAll && 'cursor-pointer', selectedMember?._id === member._id && 'ring-2 ring-primary')}>
                  <Input value={member.name} onChange={(e) => { e.stopPropagation(); updateMemberName(selectedFamily._id, member._id, e.target.value); }} onClick={(e) => e.stopPropagation()} className="text-sm font-medium bg-transparent border-none p-0 h-auto mb-1 focus-visible:ring-0 focus-visible:ring-offset-0" />
                  <p className={cn('text-lg font-bold', member.balance >= 0 ? 'text-success' : 'text-destructive')}>₹{member.balance.toLocaleString()}</p>
                </button>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20"><p className="text-sm text-muted-foreground">Family Total</p><p className="text-3xl font-display font-bold text-primary">₹{selectedFamily.totalBalance.toLocaleString()}</p></div>

            {selectedFamily.broadcastHistory.length > 0 && (<div><p className="text-sm font-medium mb-2">Recent Broadcasts</p><div className="max-h-32 overflow-y-auto space-y-1 pr-2">{[...selectedFamily.broadcastHistory].reverse().slice(0, 5).map((entry, i) => (<div key={entry._id || `hist-${i}`} className="flex justify-between text-sm p-2 rounded bg-background/50">
              <span className={entry.amount >= 0 ? 'text-success' : 'text-destructive'}>{entry.amount >= 0 ? '+' : ''}₹{entry.amount} <span className="text-muted-foreground ml-1">({entry.membersAffected.length} members)</span></span>
              <span className="text-xs text-muted-foreground">{new Date(entry.createdAt).toLocaleString()}</span>
            </div>))}</div></div>)}
          </div>)}
        </SheetContent>
      </Sheet>

      <Dialog open={showAddFamily} onOpenChange={setShowAddFamily}>
        <DialogContent className="glass-card">
          <DialogHeader><DialogTitle>Create New Family</DialogTitle></DialogHeader>
          <div className="space-y-4 py-4"><Label htmlFor="familyName">Family Name</Label><Input id="familyName" value={newFamilyName} onChange={(e) => setNewFamilyName(e.target.value)} placeholder="e.g., Royal Berry Family" /></div>
          <DialogFooter><Button variant="outline" onClick={() => setShowAddFamily(false)}>Cancel</Button><Button onClick={addFamily} className="btn-berry">Create</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteFamilyId} onOpenChange={(open) => !open && setDeleteFamilyId(null)} title="Delete Family?" description="This action is permanent and cannot be undone." confirmLabel="Delete" onConfirm={() => deleteFamilyId && handleDeleteFamily(deleteFamilyId)} variant="destructive" />

      <Dialog open={showSnapshotDialog} onOpenChange={setShowSnapshotDialog}>
        <DialogContent className="glass-card">
          <DialogHeader><DialogTitle>Save Snapshot</DialogTitle></DialogHeader>
          <div className="space-y-2 py-4"><Label htmlFor="snapshotName">Snapshot Name</Label><Input id="snapshotName" value={snapshotName} onChange={(e) => setSnapshotName(e.target.value)} placeholder={`e.g., Family Balances ${new Date().toLocaleDateString()}`} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setShowSnapshotDialog(false)}>Cancel</Button><Button onClick={saveSnapshot} className="btn-berry">Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Module3Page;