// import React, { useState, useEffect, useCallback, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import { Plus, Save, List, Filter, Star, Download, ZoomIn, ZoomOut } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
// import { Slider } from '@/components/ui/slider';
// import { Switch } from '@/components/ui/switch';
// import { toast } from 'sonner';
// import { ThreeDigitCard, CardPriceEntry, Module2Snapshot } from '@/types';
// import { generateId, generateThreeDigitCards } from '@/utils/seedData';
// import { useAutosave } from '@/hooks/useAutosave';
// import HelpTooltip from '@/components/ui/HelpTooltip';
// import { cn } from '@/lib/utils';

// const Module2Page: React.FC = () => {
//   const [cards, setCards] = useState<ThreeDigitCard[]>([]);
//   const [snapshots, setSnapshots] = useState<Module2Snapshot[]>([]);
//   const [selectedCard, setSelectedCard] = useState<ThreeDigitCard | null>(null);
//   const [newPrice, setNewPrice] = useState('');
//   const [showAddCard, setShowAddCard] = useState(false);
//   const [newCardLabel, setNewCardLabel] = useState('');
//   const [showOnlyPriced, setShowOnlyPriced] = useState(false);
//   const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
//   const [scale, setScale] = useState(1);
//   const [autoScale, setAutoScale] = useState(true);
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Load data
//   useEffect(() => {
//     const stored = localStorage.getItem('berry_module2');
//     if (stored) {
//       const data = JSON.parse(stored);
//       if (data.cards) setCards(data.cards);
//       if (data.snapshots) setSnapshots(data.snapshots);
//     } else {
//       setCards(generateThreeDigitCards());
//     }
//   }, []);

//   // Auto-scale to fit
//   useEffect(() => {
//     if (!autoScale || !containerRef.current) return;

//     const calculateScale = () => {
//       const container = containerRef.current;
//       if (!container) return;

//       const viewportHeight = window.innerHeight;
//       const headerHeight = 200; // Approximate header/controls height
//       const availableHeight = viewportHeight - headerHeight;

//       // Estimate grid dimensions based on card count
//       const cardCount = filteredCards.length || 220;
//       const cols = Math.ceil(Math.sqrt(cardCount * 1.5)); // Wider ratio
//       const rows = Math.ceil(cardCount / cols);
//       const cardHeight = 60; // Base card height in px
//       const gap = 4;
//       const totalGridHeight = rows * (cardHeight + gap);

//       const newScale = Math.min(1, availableHeight / totalGridHeight);
//       setScale(Math.max(0.3, newScale));
//     };

//     calculateScale();
//     window.addEventListener('resize', calculateScale);
//     return () => window.removeEventListener('resize', calculateScale);
//   }, [autoScale, cards.length, showOnlyPriced, showOnlyFavorites]);

//   // Autosave
//   useAutosave({
//     data: { cards, snapshots },
//     key: 'berry_module2',
//     delay: 500,
//   });

//   // Filter cards
//   const filteredCards = cards.filter(card => {
//     if (showOnlyPriced && card.currentPrice === null) return false;
//     if (showOnlyFavorites && !card.isFavorite) return false;
//     return true;
//   });

//   // Find highest/lowest priced
//   const pricedCards = cards.filter(c => c.currentPrice !== null);
//   const maxPrice = pricedCards.length > 0 ? Math.max(...pricedCards.map(c => c.currentPrice!)) : null;
//   const minPrice = pricedCards.length > 0 ? Math.min(...pricedCards.map(c => c.currentPrice!)) : null;

//   const setCardPrice = useCallback((cardId: string, price: number) => {
//     setCards(prev => prev.map(c => {
//       if (c.id === cardId) {
//         const newEntry: CardPriceEntry = {
//           id: generateId(),
//           price,
//           createdAt: new Date().toISOString(),
//         };
//         return {
//           ...c,
//           currentPrice: price,
//           priceHistory: [...c.priceHistory, newEntry],
//         };
//       }
//       return c;
//     }));
//   }, []);

//   const toggleFavorite = useCallback((cardId: string) => {
//     setCards(prev => prev.map(c => 
//       c.id === cardId ? { ...c, isFavorite: !c.isFavorite } : c
//     ));
//   }, []);

//   const handleSetPrice = () => {
//     if (!selectedCard || !newPrice) return;
//     const price = parseFloat(newPrice);
//     if (isNaN(price) || price < 0) {
//       toast.error('Please enter a valid positive number');
//       return;
//     }
//     setCardPrice(selectedCard.id, price);
//     setNewPrice('');
//     setSelectedCard(null);
//     toast.success(`Price set for card ${selectedCard.label}`);
//   };

//   const addCustomCard = () => {
//     if (!newCardLabel.trim() || newCardLabel.length !== 3) {
//       toast.error('Please enter a 3-digit label');
//       return;
//     }
//     if (cards.some(c => c.label === newCardLabel)) {
//       toast.error('Card already exists');
//       return;
//     }
//     const newCard: ThreeDigitCard = {
//       id: generateId(),
//       label: newCardLabel.trim(),
//       currentPrice: null,
//       priceHistory: [],
//       isFavorite: false,
//     };
//     setCards(prev => [...prev, newCard]);
//     setNewCardLabel('');
//     setShowAddCard(false);
//     toast.success('Card added');
//   };

//   const saveSnapshot = () => {
//     const snapshot: Module2Snapshot = {
//       id: generateId(),
//       cards: JSON.parse(JSON.stringify(cards)),
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//     setSnapshots(prev => [...prev, snapshot]);
//     toast.success('Snapshot saved!');
//   };

//   const exportData = () => {
//     const data = { cards, snapshots };
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `module2-export-${new Date().toISOString().split('T')[0]}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//     toast.success('Data exported');
//   };

//   // Update selected card when cards change
//   useEffect(() => {
//     if (selectedCard) {
//       const updated = cards.find(c => c.id === selectedCard.id);
//       if (updated) setSelectedCard(updated);
//     }
//   }, [cards, selectedCard]);

//   return (
//     <div className="space-y-4">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div className="flex items-center gap-2">
//           <h1 className="text-2xl font-display font-bold">220 Cards</h1>
//           <HelpTooltip content="Click a card to set its price. Highest priced cards blink red, lowest pulse green. Use zoom slider to adjust view." />
//         </div>
//         <div className="flex flex-wrap gap-2">
//           <Link to="/module2/listing">
//             <Button variant="outline" size="sm">
//               <List className="mr-2 h-4 w-4" />
//               Records
//             </Button>
//           </Link>
//           <Button variant="outline" size="sm" onClick={() => setShowAddCard(true)}>
//             <Plus className="mr-2 h-4 w-4" />
//             Add Card
//           </Button>
//           <Button variant="outline" size="sm" onClick={exportData}>
//             <Download className="mr-2 h-4 w-4" />
//             Export
//           </Button>
//         </div>
//       </div>

//       {/* Controls */}
//       <Card className="glass-card">
//         <CardContent className="py-3">
//           <div className="flex flex-wrap items-center gap-4">
//             {/* Filters */}
//             <div className="flex items-center gap-2">
//               <Filter className="h-4 w-4 text-muted-foreground" />
//               <div className="flex items-center gap-2">
//                 <Switch
//                   id="priced"
//                   checked={showOnlyPriced}
//                   onCheckedChange={setShowOnlyPriced}
//                 />
//                 <Label htmlFor="priced" className="text-sm">Priced Only</Label>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Switch
//                   id="favorites"
//                   checked={showOnlyFavorites}
//                   onCheckedChange={setShowOnlyFavorites}
//                 />
//                 <Label htmlFor="favorites" className="text-sm">Favorites</Label>
//               </div>
//             </div>

//             {/* Zoom */}
//             <div className="flex items-center gap-2 flex-1 min-w-[200px]">
//               <ZoomOut className="h-4 w-4 text-muted-foreground" />
//               <Slider
//                 value={[scale * 100]}
//                 onValueChange={([v]) => {
//                   setAutoScale(false);
//                   setScale(v / 100);
//                 }}
//                 min={30}
//                 max={150}
//                 step={5}
//                 className="flex-1"
//               />
//               <ZoomIn className="h-4 w-4 text-muted-foreground" />
//               <span className="text-sm text-muted-foreground w-12">{Math.round(scale * 100)}%</span>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() => setAutoScale(true)}
//                 className={cn(autoScale && 'bg-primary/10')}
//               >
//                 Auto
//               </Button>
//             </div>

//             {/* Save */}
//             <Button onClick={saveSnapshot} size="sm" className="btn-berry">
//               <Save className="mr-2 h-4 w-4" />
//               Save Snapshot
//             </Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Legend */}
//       <div className="flex gap-4 text-xs">
//         <div className="flex items-center gap-1">
//           <div className="w-3 h-3 rounded border-2 border-highlight-high bg-highlight-high/20" />
//           <span>Highest</span>
//         </div>
//         <div className="flex items-center gap-1">
//           <div className="w-3 h-3 rounded border-2 border-highlight-low bg-highlight-low/20" />
//           <span>Lowest</span>
//         </div>
//         <div className="flex items-center gap-1">
//           <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
//           <span>Favorite</span>
//         </div>
//         <div className="flex items-center gap-1">
//           <div className="w-3 h-3 rounded bg-muted" />
//           <span>No Price</span>
//         </div>
//       </div>

//       {/* Cards Grid */}
//       <div 
//         ref={containerRef}
//         className="overflow-auto"
//         style={{ maxHeight: 'calc(100vh - 320px)' }}
//       >
//         <div
//           className="grid gap-1 origin-top-left"
//           style={{
//             transform: `scale(${scale})`,
//             gridTemplateColumns: `repeat(auto-fill, minmax(55px, 1fr))`,
//             width: `${100 / scale}%`,
//           }}
//         >
//           {filteredCards.map((card) => {
//             const isHighest = maxPrice !== null && card.currentPrice === maxPrice;
//             const isLowest = minPrice !== null && card.currentPrice === minPrice && maxPrice !== minPrice;
//             const hasPrice = card.currentPrice !== null;

//             return (
//               <button
//                 key={card.id}
//                 onClick={() => setSelectedCard(card)}
//                 className={cn(
//                   'relative p-1.5 rounded text-center transition-all',
//                   'border hover:scale-110 hover:z-10',
//                   hasPrice ? 'glass-card' : 'bg-muted/30 border-border/30',
//                   isHighest && 'highlight-high border-2 border-highlight-high',
//                   isLowest && 'highlight-low border-2 border-highlight-low'
//                 )}
//               >
//                 <span className="font-mono text-xs font-medium">{card.label}</span>
//                 {hasPrice && (
//                   <div className="text-[10px] text-primary font-medium truncate">
//                     ₹{card.currentPrice}
//                   </div>
//                 )}
//                 {card.isFavorite && (
//                   <Star className="absolute -top-1 -right-1 h-3 w-3 text-yellow-500 fill-yellow-500" />
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Stats */}
//       <Card className="glass-card">
//         <CardContent className="py-3">
//           <div className="flex flex-wrap gap-6 text-sm">
//             <div>
//               <span className="text-muted-foreground">Total Cards:</span>
//               <span className="ml-2 font-medium">{cards.length}</span>
//             </div>
//             <div>
//               <span className="text-muted-foreground">Priced:</span>
//               <span className="ml-2 font-medium">{pricedCards.length}</span>
//             </div>
//             <div>
//               <span className="text-muted-foreground">Favorites:</span>
//               <span className="ml-2 font-medium">{cards.filter(c => c.isFavorite).length}</span>
//             </div>
//             <div>
//               <span className="text-muted-foreground">Snapshots:</span>
//               <span className="ml-2 font-medium">{snapshots.length}</span>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Card Detail Dialog */}
//       <Dialog open={!!selectedCard} onOpenChange={(open) => !open && setSelectedCard(null)}>
//         <DialogContent className="glass-card">
//           <DialogHeader>
//             <DialogTitle className="text-2xl font-display flex items-center gap-2">
//               Card: {selectedCard?.label}
//               {selectedCard?.isFavorite && (
//                 <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
//               )}
//             </DialogTitle>
//           </DialogHeader>

//           {selectedCard && (
//             <div className="space-y-4">
//               {/* Current Price */}
//               <div className="p-4 rounded-lg bg-muted/50">
//                 <p className="text-sm text-muted-foreground">Current Price</p>
//                 <p className="text-2xl font-bold text-primary">
//                   {selectedCard.currentPrice !== null 
//                     ? `₹${selectedCard.currentPrice.toLocaleString()}`
//                     : 'Not set'
//                   }
//                 </p>
//               </div>

//               {/* Set New Price */}
//               <div className="flex gap-2">
//                 <Input
//                   type="number"
//                   min="0"
//                   placeholder="Enter new price"
//                   value={newPrice}
//                   onChange={(e) => setNewPrice(e.target.value)}
//                   onKeyDown={(e) => e.key === 'Enter' && handleSetPrice()}
//                 />
//                 <Button onClick={handleSetPrice} className="btn-berry">
//                   Set Price
//                 </Button>
//               </div>

//               {/* Favorite Toggle */}
//               <div className="flex items-center justify-between">
//                 <Label>Mark as Favorite</Label>
//                 <Switch
//                   checked={selectedCard.isFavorite}
//                   onCheckedChange={() => toggleFavorite(selectedCard.id)}
//                 />
//               </div>

//               {/* Price History */}
//               {selectedCard.priceHistory.length > 0 && (
//                 <div>
//                   <p className="text-sm font-medium mb-2">Price History</p>
//                   <div className="max-h-32 overflow-y-auto space-y-1">
//                     {selectedCard.priceHistory.slice().reverse().map((entry) => (
//                       <div key={entry.id} className="flex justify-between text-sm p-2 rounded bg-muted/30">
//                         <span>₹{entry.price}</span>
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
//             <Button variant="outline" onClick={() => setSelectedCard(null)}>Close</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Add Card Dialog */}
//       <Dialog open={showAddCard} onOpenChange={setShowAddCard}>
//         <DialogContent className="glass-card">
//           <DialogHeader>
//             <DialogTitle>Add Custom Card</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div>
//               <Label htmlFor="cardLabel">3-Digit Label</Label>
//               <Input
//                 id="cardLabel"
//                 value={newCardLabel}
//                 onChange={(e) => setNewCardLabel(e.target.value.slice(0, 3))}
//                 placeholder="e.g., 777"
//                 maxLength={3}
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setShowAddCard(false)}>Cancel</Button>
//             <Button onClick={addCustomCard} className="btn-berry">Add Card</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default Module2Page;




import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Save, List, Filter, Star, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'; // RotateCcw icon import kiya gaya
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
// Dialog ko Sheet se replace kiya gaya
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { ThreeDigitCard, CardPriceEntry, Module2Snapshot } from '@/types';
import HelpTooltip from '@/components/ui/HelpTooltip';
import ConfirmDialog from '@/components/ui/ConfirmDialog'; // ConfirmDialog import kiya gaya
import { cn } from '@/lib/utils';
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

const Module2Page: React.FC = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ['module2Data'], queryFn: fetchModule2Data });
  const mutation = useMutation({
    mutationFn: updateModule2Data,
    onSuccess: () => {
      toast.success("Changes saved successfully!");
      queryClient.invalidateQueries({ queryKey: ['module2Data'] });
    },
    onError: (err) => {
      toast.error("Failed to save data: " + err.message);
    }
  });

  const [selectedCard, setSelectedCard] = useState<ThreeDigitCard | null>(null);
  const [newPrice, setNewPrice] = useState('');
  const [showOnlyPriced, setShowOnlyPriced] = useState(false);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [scale, setScale] = useState(1);
  const [autoScale, setAutoScale] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showSnapshotDialog, setShowSnapshotDialog] = useState(false);
  const [snapshotName, setSnapshotName] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false); // Reset confirmation ke liye state

  const cards: ThreeDigitCard[] = data?.cards || [];
  const snapshots: Module2Snapshot[] = data?.snapshots || [];

  const filteredCards = useMemo(() => cards.filter(card => {
    if (showOnlyPriced && (card.currentPrice === null || card.currentPrice === 0)) return false;
    if (showOnlyFavorites && !card.isFavorite) return false;
    return true;
  }), [cards, showOnlyPriced, showOnlyFavorites]);

  const top50HighestPriceIds = useMemo(() => {
    const pricedCards = cards.filter(c => c.currentPrice !== null && c.currentPrice > 0);
    return pricedCards
      .sort((a, b) => b.currentPrice! - a.currentPrice!)
      .slice(0, 50)
      .map(c => c._id);
  }, [cards]);

  const handleUpdate = (updatedCards: ThreeDigitCard[], updatedSnapshots: Module2Snapshot[] = snapshots) => {
    mutation.mutate({ ...data, cards: updatedCards, snapshots: updatedSnapshots });
  };

  const setCardPrice = useCallback((cardId: string, price: number) => {
    const updatedCards = cards.map(c => {
      if (c._id === cardId) {
        const newEntry = { price, createdAt: new Date().toISOString() };
        const newPriceHistory = [...c.priceHistory, newEntry];
        const newTotal = newPriceHistory.reduce((sum, entry) => sum + entry.price, 0);

        return {
          ...c,
          currentPrice: newTotal,
          priceHistory: newPriceHistory,
        };
      }
      return c;
    });
    handleUpdate(updatedCards);
  }, [cards, data]);

  const toggleFavorite = useCallback((cardId: string) => {
    const updatedCards = cards.map(c => c._id === cardId ? { ...c, isFavorite: !c.isFavorite } : c);
    handleUpdate(updatedCards);
  }, [cards, data]);

  const handleSetPrice = () => {
    if (!selectedCard || !newPrice) return;
    const price = parseFloat(newPrice);
    if (isNaN(price)) {
      toast.error('Please enter a valid number');
      return;
    }
    setCardPrice(selectedCard._id, price);
    setNewPrice('');
    toast.info(`Added ₹${price} to card ${selectedCard.label}...`);
  };

  const saveSnapshot = () => {
    if (!snapshotName.trim()) {
      toast.error("Please enter a name for the snapshot.");
      return;
    }
    const newSnapshot = {
      name: snapshotName,
      cards: JSON.parse(JSON.stringify(cards)),
      createdAt: new Date().toISOString(),
    };
    handleUpdate(cards, [...snapshots, newSnapshot]);
    setSnapshotName('');
    setShowSnapshotDialog(false);
    toast.info('Saving snapshot...');
  };

  // Naya "Start New Run" function
  const resetRun = () => {
    const resetCards = cards.map(card => ({
      ...card,
      currentPrice: null,
      priceHistory: [],
    }));
    handleUpdate(resetCards);
    setShowResetConfirm(false);
    toast.info('Starting new run for cards...');
  };

  useEffect(() => {
    if (selectedCard) {
      const updated = cards.find(c => c._id === selectedCard._id);
      setSelectedCard(updated || null);
    }
  }, [cards, selectedCard]);

  if (isLoading) return <div className="flex justify-center items-center h-full"><div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (error) return <div className="text-destructive text-center">An error occurred: {error.message}</div>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-display font-bold">220 Cards</h1>
          <HelpTooltip content="Click a card to add prices. The total is shown. Top 50 highest priced cards blink red." />
        </div>
        <Link to="/module2/listing">
          <Button variant="outline" size="sm"><List className="mr-2 h-4 w-4" />Records</Button>
        </Link>
      </div>

      <Card className="glass-card">
        <CardContent className="py-3">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2"><Filter className="h-4 w-4 text-muted-foreground" />
              <div className="flex items-center gap-2"><Switch id="priced" checked={showOnlyPriced} onCheckedChange={setShowOnlyPriced} /><Label htmlFor="priced" className="text-sm">Priced Only</Label></div>
              <div className="flex items-center gap-2"><Switch id="favorites" checked={showOnlyFavorites} onCheckedChange={setShowOnlyFavorites} /><Label htmlFor="favorites" className="text-sm">Favorites</Label></div>
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[200px]"><ZoomOut className="h-4 w-4 text-muted-foreground" /><Slider value={[scale * 100]} onValueChange={([v]) => { setAutoScale(false); setScale(v / 100); }} min={30} max={150} step={5} className="flex-1" /><ZoomIn className="h-4 w-4 text-muted-foreground" /><span className="text-sm text-muted-foreground w-12">{Math.round(scale * 100)}%</span><Button variant="ghost" size="sm" onClick={() => setAutoScale(true)} className={cn(autoScale && 'bg-primary/10')}>Auto</Button></div>

            <div className="flex gap-2">
              <Button onClick={() => setShowSnapshotDialog(true)} size="sm" className="btn-berry" disabled={mutation.isPending}><Save className="mr-2 h-4 w-4" />{mutation.isPending ? 'Saving...' : 'Save Snapshot'}</Button>
              <Button variant="outline" size="sm" onClick={() => setShowResetConfirm(true)}><RotateCcw className="mr-2 h-4 w-4" />New Run</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 text-xs">
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded border-2 border-highlight-high bg-highlight-high/20" /><span>Top 50 Highest</span></div>
        <div className="flex items-center gap-1"><Star className="h-3 w-3 text-yellow-500 fill-yellow-500" /><span>Favorite</span></div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-muted" /><span>No Price</span></div>
      </div>

      <div ref={containerRef} className="overflow-auto" style={{ maxHeight: 'calc(100vh - 320px)' }}>
        <div className="grid gap-1 origin-top-left" style={{ transform: `scale(${scale})`, gridTemplateColumns: `repeat(auto-fill, minmax(55px, 1fr))`, width: `${100 / scale}%` }}>
          {filteredCards.map((card) => {
            const isHighest = top50HighestPriceIds.includes(card._id);
            const hasPrice = card.currentPrice !== null && card.currentPrice !== 0;
            return (
              <button key={card._id} onClick={() => setSelectedCard(card)} className={cn('relative p-1.5 rounded text-center transition-all', 'border hover:scale-110 hover:z-10', hasPrice ? 'glass-card' : 'bg-muted/30 border-border/30', isHighest && 'highlight-high border-2 border-highlight-high')}>
                <span className="font-mono text-xs font-medium">{card.label}</span>
                {hasPrice && (<div className="text-[10px] text-primary font-medium truncate">₹{card.currentPrice}</div>)}
                {card.isFavorite && (<Star className="absolute -top-1 -right-1 h-3 w-3 text-yellow-500 fill-yellow-500" />)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Side Panel UI (Sheet) - Dialog ko isse replace kiya gaya */}
      <Sheet open={!!selectedCard} onOpenChange={(open) => !open && setSelectedCard(null)}>
        <SheetContent className="glass-card w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="text-2xl font-display flex items-center gap-2">
              Card: {selectedCard?.label}
              {selectedCard?.isFavorite && (<Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />)}
            </SheetTitle>
          </SheetHeader>
          {selectedCard && (
            <div className="space-y-6 py-6">
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">Current Total Price</p>
                <p className="text-2xl font-bold text-primary">{selectedCard.currentPrice !== null ? `₹${selectedCard.currentPrice.toLocaleString()}` : 'Not set'}</p>
              </div>

              <div className="flex gap-2">
                <Input type="number" placeholder="Enter new price to add" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSetPrice()} />
                <Button onClick={handleSetPrice} className="btn-berry">Add Price</Button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <Label htmlFor="favorite-switch">Mark as Favorite</Label>
                <Switch id="favorite-switch" checked={selectedCard.isFavorite} onCheckedChange={() => toggleFavorite(selectedCard._id)} />
              </div>

              {selectedCard.priceHistory.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Price History</p>
                  <div className="max-h-48 overflow-y-auto space-y-1 pr-2">
                    {[...selectedCard.priceHistory].reverse().map((entry, index) => (
                      <div key={entry._id || `history-${index}`} className="flex justify-between text-sm p-2 rounded bg-background/50">
                        <span className={cn('font-mono', entry.price >= 0 ? 'text-success' : 'text-destructive')}>
                          {entry.price >= 0 ? '+' : ''}₹{entry.price}
                        </span>
                        <span className="text-xs text-muted-foreground">{new Date(entry.createdAt).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={showSnapshotDialog} onOpenChange={setShowSnapshotDialog}>
        <DialogContent className="glass-card">
          <DialogHeader><DialogTitle>Save Snapshot</DialogTitle></DialogHeader>
          <div className="space-y-2 py-4"><Label htmlFor="snapshotName">Snapshot Name</Label><Input id="snapshotName" value={snapshotName} onChange={(e) => setSnapshotName(e.target.value)} placeholder={`e.g., Card Prices ${new Date().toLocaleDateString()}`} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setShowSnapshotDialog(false)}>Cancel</Button><Button onClick={saveSnapshot} className="btn-berry">Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        open={showResetConfirm}
        onOpenChange={setShowResetConfirm}
        title="Start New Run for Cards?"
        description="This will reset all current card prices and their history. Saved snapshots will remain."
        confirmLabel="Start New"
        onConfirm={resetRun}
        variant="destructive"
      />
    </div>
  );
};

export default Module2Page;