// import React, { useState, useEffect, useCallback } from 'react';
// import { Link } from 'react-router-dom';
// import { Plus, Save, RotateCcw, Download, List } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
// import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
// import { Label } from '@/components/ui/label';
// import { toast } from 'sonner';
// import { Digit, DigitEntry, Module1Snapshot } from '@/types';
// import { generateId, seedDigits } from '@/utils/seedData';
// import { useAutosave } from '@/hooks/useAutosave';
// import ConfirmDialog from '@/components/ui/ConfirmDialog';
// import HelpTooltip from '@/components/ui/HelpTooltip';
// import { cn } from '@/lib/utils';

// const Module1Page: React.FC = () => {
//   const [digits, setDigits] = useState<Digit[]>(seedDigits);
//   const [snapshots, setSnapshots] = useState<Module1Snapshot[]>([]);
//   const [selectedDigit, setSelectedDigit] = useState<Digit | null>(null);
//   const [newValue, setNewValue] = useState('');
//   const [showAddDigit, setShowAddDigit] = useState(false);
//   const [newDigitLabel, setNewDigitLabel] = useState('');
//   const [showResetConfirm, setShowResetConfirm] = useState(false);
//   const [editingEntry, setEditingEntry] = useState<{ digitId: string; entry: DigitEntry } | null>(null);
//   const [editValue, setEditValue] = useState('');

//   // Load data from localStorage
//   useEffect(() => {
//     const stored = localStorage.getItem('berry_module1');
//     if (stored) {
//       const data = JSON.parse(stored);
//       if (data.currentRun) setDigits(data.currentRun);
//       if (data.snapshots) setSnapshots(data.snapshots);
//     }
//   }, []);

//   // Autosave
//   useAutosave({
//     data: { currentRun: digits, snapshots },
//     key: 'berry_module1',
//     delay: 500,
//   });

//   // Calculate grand total
//   const grandTotal = digits.reduce((sum, d) => sum + d.total, 0);

//   // Find highest and lowest
//   const digitsWithValues = digits.filter(d => d.entries.length > 0);
//   const maxTotal = digitsWithValues.length > 0 ? Math.max(...digitsWithValues.map(d => d.total)) : null;
//   const minTotal = digitsWithValues.length > 0 ? Math.min(...digitsWithValues.map(d => d.total)) : null;

//   const addValueToDigit = useCallback((digitId: string, value: number) => {
//     setDigits(prev => prev.map(d => {
//       if (d.id === digitId) {
//         const newEntry: DigitEntry = {
//           id: generateId(),
//           value,
//           createdAt: new Date().toISOString(),
//         };
//         const newEntries = [...d.entries, newEntry];
//         return {
//           ...d,
//           entries: newEntries,
//           total: newEntries.reduce((sum, e) => sum + e.value, 0),
//         };
//       }
//       return d;
//     }));
//   }, []);

//   const handleAddValue = () => {
//     if (!selectedDigit || !newValue) return;
//     const value = parseFloat(newValue);
//     if (isNaN(value)) {
//       toast.error('Please enter a valid number');
//       return;
//     }
//     addValueToDigit(selectedDigit.id, value);
//     setNewValue('');
//     toast.success(`Added ${value >= 0 ? '+' : ''}${value} to digit ${selectedDigit.label}`);
//   };

//   const deleteEntry = (digitId: string, entryId: string) => {
//     setDigits(prev => prev.map(d => {
//       if (d.id === digitId) {
//         const newEntries = d.entries.filter(e => e.id !== entryId);
//         return {
//           ...d,
//           entries: newEntries,
//           total: newEntries.reduce((sum, e) => sum + e.value, 0),
//         };
//       }
//       return d;
//     }));
//     toast.success('Entry deleted');
//   };

//   const updateEntry = (digitId: string, entryId: string, newValue: number) => {
//     setDigits(prev => prev.map(d => {
//       if (d.id === digitId) {
//         const newEntries = d.entries.map(e => 
//           e.id === entryId ? { ...e, value: newValue } : e
//         );
//         return {
//           ...d,
//           entries: newEntries,
//           total: newEntries.reduce((sum, e) => sum + e.value, 0),
//         };
//       }
//       return d;
//     }));
//     setEditingEntry(null);
//     toast.success('Entry updated');
//   };

//   const saveSnapshot = () => {
//     const snapshot: Module1Snapshot = {
//       id: generateId(),
//       digits: JSON.parse(JSON.stringify(digits)),
//       grandTotal,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//     setSnapshots(prev => [...prev, snapshot]);
//     toast.success('Snapshot saved!');
//   };

//   const resetRun = () => {
//     setDigits(prev => prev.map(d => ({
//       ...d,
//       entries: [],
//       total: 0,
//     })));
//     setShowResetConfirm(false);
//     toast.success('Started new run');
//   };

//   const addCustomDigit = () => {
//     if (!newDigitLabel.trim()) {
//       toast.error('Please enter a label');
//       return;
//     }
//     const newDigit: Digit = {
//       id: generateId(),
//       label: newDigitLabel.trim(),
//       entries: [],
//       total: 0,
//     };
//     setDigits(prev => [...prev, newDigit]);
//     setNewDigitLabel('');
//     setShowAddDigit(false);
//     toast.success('Custom digit added');
//   };

//   const exportData = () => {
//     const data = { currentRun: digits, snapshots };
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `module1-export-${new Date().toISOString().split('T')[0]}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//     toast.success('Data exported');
//   };

//   // Update selected digit when digits change
//   useEffect(() => {
//     if (selectedDigit) {
//       const updated = digits.find(d => d.id === selectedDigit.id);
//       if (updated) setSelectedDigit(updated);
//     }
//   }, [digits, selectedDigit]);

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div className="flex items-center gap-2">
//           <h1 className="text-2xl font-display font-bold">Digit List</h1>
//           <HelpTooltip content="Click on a digit to add values. The total updates automatically. Highest total shows red glow, lowest shows green." />
//         </div>
//         <div className="flex flex-wrap gap-2">
//           <Link to="/module1/listing">
//             <Button variant="outline" size="sm">
//               <List className="mr-2 h-4 w-4" />
//               Saved Records
//             </Button>
//           </Link>
//           <Button variant="outline" size="sm" onClick={() => setShowAddDigit(true)}>
//             <Plus className="mr-2 h-4 w-4" />
//             Add Digit
//           </Button>
//           <Button variant="outline" size="sm" onClick={exportData}>
//             <Download className="mr-2 h-4 w-4" />
//             Export
//           </Button>
//         </div>
//       </div>

//       {/* Digit Grid */}
//       <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
//         {digits.map((digit) => {
//           const isHighest = maxTotal !== null && digit.total === maxTotal && digit.entries.length > 0;
//           const isLowest = minTotal !== null && digit.total === minTotal && digit.entries.length > 0 && maxTotal !== minTotal;
          
//           return (
//             <button
//               key={digit.id}
//               onClick={() => setSelectedDigit(digit)}
//               className={cn(
//                 'tile aspect-square flex flex-col items-center justify-center relative',
//                 'text-2xl font-display font-bold',
//                 isHighest && 'highlight-high border-2 border-highlight-high',
//                 isLowest && 'highlight-low border-2 border-highlight-low'
//               )}
//             >
//               <span>{digit.label}</span>
//               {digit.entries.length > 0 && (
//                 <span className={cn(
//                   'absolute -top-1 -right-1 px-1.5 py-0.5 text-xs font-medium rounded-full',
//                   'bg-primary text-primary-foreground min-w-[24px]'
//                 )}>
//                   {digit.total >= 0 ? '+' : ''}{digit.total}
//                 </span>
//               )}
//             </button>
//           );
//         })}
//       </div>

//       {/* Summary Card */}
//       <Card className="glass-card">
//         <CardHeader>
//           <CardTitle className="text-lg">Summary</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div>
//               <p className="text-sm text-muted-foreground">Grand Total</p>
//               <p className="text-2xl font-bold text-primary">
//                 {grandTotal >= 0 ? '+' : ''}{grandTotal.toLocaleString()}
//               </p>
//             </div>
//             <div>
//               <p className="text-sm text-muted-foreground">Active Digits</p>
//               <p className="text-2xl font-bold">{digitsWithValues.length}</p>
//             </div>
//             <div>
//               <p className="text-sm text-muted-foreground">Total Entries</p>
//               <p className="text-2xl font-bold">
//                 {digits.reduce((sum, d) => sum + d.entries.length, 0)}
//               </p>
//             </div>
//             <div>
//               <p className="text-sm text-muted-foreground">Snapshots</p>
//               <p className="text-2xl font-bold">{snapshots.length}</p>
//             </div>
//           </div>
          
//           <div className="flex gap-3 mt-4 pt-4 border-t border-border/50">
//             <Button onClick={saveSnapshot} className="btn-berry">
//               <Save className="mr-2 h-4 w-4" />
//               Save Snapshot
//             </Button>
//             <Button variant="outline" onClick={() => setShowResetConfirm(true)}>
//               <RotateCcw className="mr-2 h-4 w-4" />
//               Start New Run
//             </Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Legend */}
//       <div className="flex gap-4 text-sm">
//         <div className="flex items-center gap-2">
//           <div className="w-4 h-4 rounded border-2 border-highlight-high bg-highlight-high/20" />
//           <span>Highest Total</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <div className="w-4 h-4 rounded border-2 border-highlight-low bg-highlight-low/20" />
//           <span>Lowest Total</span>
//         </div>
//       </div>

//       {/* Digit Detail Sheet */}
//       <Sheet open={!!selectedDigit} onOpenChange={(open) => !open && setSelectedDigit(null)}>
//         <SheetContent className="glass-card w-full sm:max-w-md">
//           <SheetHeader>
//             <SheetTitle className="text-2xl font-display">
//               Digit: {selectedDigit?.label}
//             </SheetTitle>
//           </SheetHeader>
          
//           {selectedDigit && (
//             <div className="mt-6 space-y-6">
//               {/* Add Value */}
//               <div className="flex gap-2">
//                 <Input
//                   type="text"
//                   inputMode="decimal"
//                   placeholder="Enter value (e.g., 100 or -50)"
//                   value={newValue}
//                   onChange={(e) => setNewValue(e.target.value)}
//                   onKeyDown={(e) => e.key === 'Enter' && handleAddValue()}
//                   className="flex-1"
//                 />
//                 <Button onClick={handleAddValue} className="btn-berry">
//                   <Plus className="h-4 w-4" />
//                 </Button>
//               </div>

//               {/* Entries List */}
//               <div className="space-y-2 max-h-[50vh] overflow-y-auto">
//                 {selectedDigit.entries.length === 0 ? (
//                   <p className="text-center text-muted-foreground py-8">
//                     No entries yet. Add a value above.
//                   </p>
//                 ) : (
//                   selectedDigit.entries.map((entry) => (
//                     <div
//                       key={entry.id}
//                       className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
//                     >
//                       <span className={cn(
//                         'font-mono font-medium',
//                         entry.value >= 0 ? 'text-success' : 'text-destructive'
//                       )}>
//                         {entry.value >= 0 ? '+' : ''}{entry.value}
//                       </span>
//                       <div className="flex gap-1">
//                         <Button
//                           variant="ghost"
//                           size="sm"
//                           onClick={() => {
//                             setEditingEntry({ digitId: selectedDigit.id, entry });
//                             setEditValue(entry.value.toString());
//                           }}
//                         >
//                           Edit
//                         </Button>
//                         <Button
//                           variant="ghost"
//                           size="sm"
//                           className="text-destructive"
//                           onClick={() => deleteEntry(selectedDigit.id, entry.id)}
//                         >
//                           Delete
//                         </Button>
//                       </div>
//                     </div>
//                   ))
//                 )}
//               </div>

//               {/* Total */}
//               <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
//                 <p className="text-sm text-muted-foreground">Total for this digit</p>
//                 <p className="text-3xl font-display font-bold text-primary">
//                   {selectedDigit.total >= 0 ? '+' : ''}{selectedDigit.total.toLocaleString()}
//                 </p>
//               </div>
//             </div>
//           )}
//         </SheetContent>
//       </Sheet>

//       {/* Add Custom Digit Dialog */}
//       <Dialog open={showAddDigit} onOpenChange={setShowAddDigit}>
//         <DialogContent className="glass-card">
//           <DialogHeader>
//             <DialogTitle>Add Custom Digit</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div>
//               <Label htmlFor="digitLabel">Digit Label</Label>
//               <Input
//                 id="digitLabel"
//                 value={newDigitLabel}
//                 onChange={(e) => setNewDigitLabel(e.target.value)}
//                 placeholder="e.g., X or 10"
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setShowAddDigit(false)}>Cancel</Button>
//             <Button onClick={addCustomDigit} className="btn-berry">Add Digit</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Edit Entry Dialog */}
//       <Dialog open={!!editingEntry} onOpenChange={(open) => !open && setEditingEntry(null)}>
//         <DialogContent className="glass-card">
//           <DialogHeader>
//             <DialogTitle>Edit Entry</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div>
//               <Label htmlFor="editValue">Value</Label>
//               <Input
//                 id="editValue"
//                 type="text"
//                 inputMode="decimal"
//                 value={editValue}
//                 onChange={(e) => setEditValue(e.target.value)}
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setEditingEntry(null)}>Cancel</Button>
//             <Button 
//               onClick={() => {
//                 const value = parseFloat(editValue);
//                 if (!isNaN(value) && editingEntry) {
//                   updateEntry(editingEntry.digitId, editingEntry.entry.id, value);
//                 }
//               }} 
//               className="btn-berry"
//             >
//               Update
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Reset Confirmation */}
//       <ConfirmDialog
//         open={showResetConfirm}
//         onOpenChange={setShowResetConfirm}
//         title="Start New Run?"
//         description="This will clear all current digit values. Saved snapshots will remain intact."
//         confirmLabel="Start New"
//         onConfirm={resetRun}
//         variant="destructive"
//       />
//     </div>
//   );
// };

// export default Module1Page;






import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Save, RotateCcw, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Digit, DigitEntry, Module1Snapshot } from '@/types';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import HelpTooltip from '@/components/ui/HelpTooltip';
import { cn } from '@/lib/utils';
import api from '@/services/api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// सर्वर से डेटा लाने के लिए फंक्शन
const fetchModule1Data = async () => {
    const { data } = await api.get('/module1');
    return data.data;
};

// सर्वर पर डेटा अपडेट करने के लिए फंक्शन
const updateModule1Data = async (updatedData: any) => {
    const { data } = await api.post('/module1', updatedData);
    return data.data;
};

const Module1Page: React.FC = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ['module1Data'],
    queryFn: fetchModule1Data,
  });

  const mutation = useMutation({
    mutationFn: updateModule1Data,
    onSuccess: () => {
      toast.success("Changes saved successfully!");
      queryClient.invalidateQueries({ queryKey: ['module1Data'] });
    },
    onError: (err) => {
      toast.error("Failed to save data: " + err.message);
    }
  });

  // कंपोनेंट की लोकल स्टेट
  const [selectedDigit, setSelectedDigit] = useState<Digit | null>(null);
  const [newValue, setNewValue] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<{ digitId: string; entry: DigitEntry } | null>(null);
  const [editValue, setEditValue] = useState('');
  const [showSnapshotDialog, setShowSnapshotDialog] = useState(false);
  const [snapshotName, setSnapshotName] = useState('');

  // सर्वर से आए डेटा को स्टेट में रखना
  const digits: Digit[] = data?.currentRun || [];
  const snapshots: Module1Snapshot[] = data?.snapshots || [];

  const grandTotal = useMemo(() => digits.reduce((sum, d) => sum + d.total, 0), [digits]);

  // टॉप 5 सबसे ज़्यादा टोटल वाले डिजिट्स की IDs निकालना
  const top5HighestDigitIds = useMemo(() => {
    const digitsWithValues = digits.filter(d => d.total !== 0);
    return digitsWithValues
      .sort((a, b) => b.total - a.total)
      .slice(0, 5)
      .map(d => d._id);
  }, [digits]);
  
  // बैकएंड पर डेटा अपडेट भेजने का मुख्य फंक्शन
  const handleUpdate = (updatedDigits: Digit[], updatedSnapshots: Module1Snapshot[] = snapshots) => {
    const payload = {
      ...data,
      currentRun: updatedDigits,
      snapshots: updatedSnapshots
    };
    mutation.mutate(payload);
  };

  const handleAddValue = () => {
    if (!selectedDigit || !newValue) return;
    const value = parseFloat(newValue);
    if (isNaN(value)) {
      toast.error('Please enter a valid number');
      return;
    }
    
    const updatedDigits = digits.map(d => {
        if (d._id === selectedDigit._id) {
            const newEntry = { value, createdAt: new Date().toISOString() };
            const newEntries = [...d.entries, newEntry];
            return {
                ...d,
                entries: newEntries,
                total: newEntries.reduce((sum, e) => sum + e.value, 0)
            };
        }
        return d;
    });
    
    handleUpdate(updatedDigits);
    setNewValue('');
    toast.info(`Adding ${value >= 0 ? '+' : ''}${value} to digit ${selectedDigit.label}...`);
  };

  const deleteEntry = (digitId: string, entryId: string) => {
     const updatedDigits = digits.map(d => {
        if(d._id === digitId) {
            const newEntries = d.entries.filter(e => e._id !== entryId);
            return {
                ...d,
                entries: newEntries,
                total: newEntries.reduce((sum, e) => sum + e.value, 0)
            };
        }
        return d;
     });
     handleUpdate(updatedDigits);
     toast.info('Deleting entry...');
  };

  const updateEntry = (digitId: string, entryId: string, newValue: number) => {
    const updatedDigits = digits.map(d => {
        if(d._id === digitId) {
            const newEntries = d.entries.map(e => e._id === entryId ? {...e, value: newValue} : e);
            return {
                ...d,
                entries: newEntries,
                total: newEntries.reduce((sum, e) => sum + e.value, 0)
            };
        }
        return d;
    });
    handleUpdate(updatedDigits);
    setEditingEntry(null);
    toast.info('Updating entry...');
  };

  const saveSnapshot = () => {
    if (!snapshotName.trim()) {
      toast.error("Please enter a name for the snapshot.");
      return;
    }

    const newSnapshot = {
      name: snapshotName,
      digits: JSON.parse(JSON.stringify(digits)),
      grandTotal,
      createdAt: new Date().toISOString(),
    };

    const updatedSnapshots = [...snapshots, newSnapshot];
    handleUpdate(digits, updatedSnapshots);
    
    setSnapshotName('');
    setShowSnapshotDialog(false);
    toast.info('Saving snapshot...');
  };

  const resetRun = () => {
    const resetDigits = digits.map(d => ({
      ...d,
      entries: [],
      total: 0,
    }));
    handleUpdate(resetDigits);
    setShowResetConfirm(false);
    toast.info('Starting new run...');
  };
  
  useEffect(() => {
    if (selectedDigit) {
      const updated = digits.find(d => d._id === selectedDigit._id);
      setSelectedDigit(updated || null);
    }
  }, [digits, selectedDigit]);

  if (isLoading) return <div className="flex justify-center items-center h-full"><div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (error) return <div className="text-destructive text-center">An error occurred: {error.message}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-display font-bold">Digit List</h1>
          <HelpTooltip content="Click on a digit to add values. Top 5 highest totals show a red glow. Save your progress as a named snapshot." />
        </div>
        <Link to="/module1/listing">
          <Button variant="outline" size="sm">
            <List className="mr-2 h-4 w-4" />
            Saved Records
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
        {digits.map((digit) => {
          const isHighest = top5HighestDigitIds.includes(digit._id);
          
          return (
            <button
              key={digit._id}
              onClick={() => setSelectedDigit(digit)}
              className={cn(
                'tile aspect-square flex flex-col items-center justify-center relative',
                'text-2xl font-display font-bold',
                isHighest && 'highlight-high border-2 border-highlight-high',
              )}
            >
              <span>{digit.label}</span>
              {digit.entries.length > 0 && (
                <span className={cn(
                  'absolute -top-1 -right-1 px-1.5 py-0.5 text-xs font-medium rounded-full',
                  'bg-primary text-primary-foreground min-w-[24px]'
                )}>
                  {digit.total >= 0 ? '+' : ''}{digit.total}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <Card className="glass-card">
        <CardHeader><CardTitle className="text-lg">Summary</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Grand Total</p>
              <p className="text-2xl font-bold text-primary">{grandTotal >= 0 ? '+' : ''}{grandTotal.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Digits</p>
              <p className="text-2xl font-bold">{digits.filter(d => d.entries.length > 0).length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Entries</p>
              <p className="text-2xl font-bold">{digits.reduce((sum, d) => sum + d.entries.length, 0)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Snapshots</p>
              <p className="text-2xl font-bold">{snapshots.length}</p>
            </div>
          </div>
          
          <div className="flex gap-3 mt-4 pt-4 border-t border-border/50">
            <Button onClick={() => setShowSnapshotDialog(true)} className="btn-berry" disabled={mutation.isPending}>
              <Save className="mr-2 h-4 w-4" />
              {mutation.isPending ? 'Saving...' : 'Save Snapshot'}
            </Button>
            <Button variant="outline" onClick={() => setShowResetConfirm(true)}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Start New Run
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2 border-highlight-high bg-highlight-high/20" />
          <span>Top 5 Highest Totals</span>
        </div>
      </div>

      <Sheet open={!!selectedDigit} onOpenChange={(open) => !open && setSelectedDigit(null)}>
        <SheetContent className="glass-card w-full sm:max-w-md">
          <SheetHeader><SheetTitle className="text-2xl font-display">Digit: {selectedDigit?.label}</SheetTitle></SheetHeader>
          {selectedDigit && (
            <div className="mt-6 space-y-6">
              <div className="flex gap-2">
                <Input type="number" placeholder="Enter value (e.g., 100 or -50)" value={newValue} onChange={(e) => setNewValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAddValue()} className="flex-1"/>
                <Button onClick={handleAddValue} className="btn-berry"><Plus className="h-4 w-4" /></Button>
              </div>
              <div className="space-y-2 max-h-[50vh] overflow-y-auto">
                {selectedDigit.entries.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No entries yet.</p>
                ) : (
                  [...selectedDigit.entries].reverse().map((entry) => (
                    <div key={entry._id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className={cn('font-mono font-medium', entry.value >= 0 ? 'text-success' : 'text-destructive')}>{entry.value >= 0 ? '+' : ''}{entry.value}</span>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => { setEditingEntry({ digitId: selectedDigit._id, entry }); setEditValue(entry.value.toString()); }}>Edit</Button>
                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => deleteEntry(selectedDigit._id, entry._id)}>Delete</Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground">Total for this digit</p>
                <p className="text-3xl font-display font-bold text-primary">{selectedDigit.total >= 0 ? '+' : ''}{selectedDigit.total.toLocaleString()}</p>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={showSnapshotDialog} onOpenChange={setShowSnapshotDialog}>
        <DialogContent className="glass-card">
          <DialogHeader><DialogTitle>Save Snapshot</DialogTitle></DialogHeader>
          <div className="space-y-2 py-4">
            <Label htmlFor="snapshotName">Snapshot Name</Label>
            <Input id="snapshotName" value={snapshotName} onChange={(e) => setSnapshotName(e.target.value)} placeholder={`e.g., Evening Run ${new Date().toLocaleDateString()}`}/>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSnapshotDialog(false)}>Cancel</Button>
            <Button onClick={saveSnapshot} className="btn-berry">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <ConfirmDialog open={showResetConfirm} onOpenChange={setShowResetConfirm} title="Start New Run?" description="This will clear all current digit values. Saved snapshots will remain." confirmLabel="Start New" onConfirm={resetRun} variant="destructive"/>
    </div>
  );
};

export default Module1Page;