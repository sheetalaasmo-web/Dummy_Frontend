import React, { useRef } from 'react';
import { Moon, Sun, Type, Palette, Sparkles, Download, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import { useTheme } from '@/contexts/ThemeContext';
import { ThemeMode, FontFamily, FontSize, BerryPreset } from '@/types';
import { exportAllData, importData, clearAllData } from '@/utils/seedData';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { cn } from '@/lib/utils';

const Settings: React.FC = () => {
  const { settings, updateTheme, updatePrimaryColor, updateFontFamily, updateFontSize, toggleAnimations } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showClearConfirm, setShowClearConfirm] = React.useState(false);

  const colorPresets: { value: BerryPreset; label: string; color: string }[] = [
    { value: 'berry', label: 'Berry', color: 'hsl(280 70% 50%)' },
    { value: 'grape', label: 'Grape', color: 'hsl(260 70% 45%)' },
    { value: 'plum', label: 'Plum', color: 'hsl(300 60% 40%)' },
    { value: 'cherry', label: 'Cherry', color: 'hsl(350 75% 50%)' },
  ];

  const fontFamilies: { value: FontFamily; label: string }[] = [
    { value: 'Inter', label: 'Inter' },
    { value: 'Space Grotesk', label: 'Space Grotesk' },
    { value: 'JetBrains Mono', label: 'JetBrains Mono' },
  ];

  const fontSizes: { value: FontSize; label: string }[] = [
    { value: 'small', label: 'Small' },
    { value: 'normal', label: 'Normal' },
    { value: 'large', label: 'Large' },
  ];

  const handleExport = () => {
    const data = exportAllData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `berrycasino-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Data exported successfully');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (importData(content)) {
        toast.success('Data imported successfully. Refreshing...');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error('Failed to import data. Invalid format.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    clearAllData();
    setShowClearConfirm(false);
    toast.success('All data cleared. Refreshing...');
    setTimeout(() => window.location.reload(), 1000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-display font-bold">Settings</h1>

      {/* Theme Mode */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {settings.mode === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            Theme Mode
          </CardTitle>
          <CardDescription>Switch between light and dark mode</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <Label htmlFor="theme-mode">Dark Mode</Label>
            <Switch
              id="theme-mode"
              checked={settings.mode === 'dark'}
              onCheckedChange={(checked) => updateTheme(checked ? 'dark' : 'light')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Primary Color */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Primary Color
          </CardTitle>
          <CardDescription>Choose your berry theme color</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            {colorPresets.map((preset) => (
              <button
                key={preset.value}
                onClick={() => updatePrimaryColor(preset.value)}
                className={cn(
                  'w-12 h-12 rounded-full transition-all',
                  'ring-2 ring-offset-2 ring-offset-background',
                  settings.primaryColor === preset.value 
                    ? 'ring-foreground scale-110' 
                    : 'ring-transparent hover:scale-105'
                )}
                style={{ backgroundColor: preset.color }}
                title={preset.label}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Font Family */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="h-5 w-5" />
            Font Family
          </CardTitle>
          <CardDescription>Choose your preferred font</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={settings.fontFamily}
            onValueChange={(value) => updateFontFamily(value as FontFamily)}
            className="grid grid-cols-3 gap-3"
          >
            {fontFamilies.map((font) => (
              <div key={font.value}>
                <RadioGroupItem
                  value={font.value}
                  id={`font-${font.value}`}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={`font-${font.value}`}
                  className={cn(
                    'flex flex-col items-center p-3 rounded-lg border cursor-pointer',
                    'peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10',
                    'hover:bg-muted/50 transition-colors'
                  )}
                  style={{ fontFamily: font.value }}
                >
                  {font.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Font Size */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Font Size</CardTitle>
          <CardDescription>Adjust the global font size</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={settings.fontSize}
            onValueChange={(value) => updateFontSize(value as FontSize)}
            className="grid grid-cols-3 gap-3"
          >
            {fontSizes.map((size) => (
              <div key={size.value}>
                <RadioGroupItem
                  value={size.value}
                  id={`size-${size.value}`}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={`size-${size.value}`}
                  className={cn(
                    'flex flex-col items-center p-3 rounded-lg border cursor-pointer',
                    'peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10',
                    'hover:bg-muted/50 transition-colors'
                  )}
                >
                  {size.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Animations */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Animations
          </CardTitle>
          <CardDescription>Toggle UI animations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <Label htmlFor="animations">Enable Animations</Label>
            <Switch
              id="animations"
              checked={settings.animationsEnabled}
              onCheckedChange={toggleAnimations}
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>Export, import, or clear your data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export All Data
            </Button>
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              <Upload className="mr-2 h-4 w-4" />
              Import Data
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </div>
          <div className="pt-4 border-t border-border">
            <Button 
              variant="outline" 
              className="text-destructive"
              onClick={() => setShowClearConfirm(true)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Clear All Data
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
              This will reset all modules, users, and settings to defaults.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Clear Data Confirmation */}
      <ConfirmDialog
        open={showClearConfirm}
        onOpenChange={setShowClearConfirm}
        title="Clear All Data?"
        description="This will delete all your data including users, module data, and settings. This cannot be undone."
        confirmLabel="Clear Everything"
        onConfirm={handleClearData}
        variant="destructive"
      />
    </div>
  );
};

export default Settings;
