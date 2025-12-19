import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeSettings, ThemeMode, FontFamily, FontSize, BerryPreset } from '@/types';

interface ThemeContextType {
  settings: ThemeSettings;
  updateTheme: (mode: ThemeMode) => void;
  updatePrimaryColor: (color: BerryPreset) => void;
  updateFontFamily: (font: FontFamily) => void;
  updateFontSize: (size: FontSize) => void;
  toggleAnimations: () => void;
}

const defaultSettings: ThemeSettings = {
  mode: 'dark',
  primaryColor: 'berry',
  fontFamily: 'Inter',
  fontSize: 'normal',
  animationsEnabled: true,
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const fontSizeMap: Record<FontSize, string> = {
  small: '14px',
  normal: '16px',
  large: '18px',
};

const fontFamilyMap: Record<FontFamily, string> = {
  'Inter': "'Inter', sans-serif",
  'Space Grotesk': "'Space Grotesk', sans-serif",
  'JetBrains Mono': "'JetBrains Mono', monospace",
};

const colorPresets: Record<BerryPreset, { primary: string; accent: string }> = {
  berry: { primary: '280 70% 50%', accent: '330 85% 60%' },
  grape: { primary: '260 70% 45%', accent: '290 80% 55%' },
  plum: { primary: '300 60% 40%', accent: '320 75% 55%' },
  cherry: { primary: '350 75% 50%', accent: '10 90% 60%' },
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<ThemeSettings>(defaultSettings);

  // Load settings from localStorage
  useEffect(() => {
    const storedSettings = localStorage.getItem('berry_theme');
    if (storedSettings) {
      const parsed = JSON.parse(storedSettings);
      setSettings({ ...defaultSettings, ...parsed });
    }
  }, []);

  // Apply theme changes to DOM
  useEffect(() => {
    const root = document.documentElement;
    
    // Apply dark/light mode
    if (settings.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Apply font family
    root.style.setProperty('--font-family', fontFamilyMap[settings.fontFamily]);
    
    // Apply font size
    root.style.setProperty('--font-size-base', fontSizeMap[settings.fontSize]);
    
    // Apply color preset
    const colors = colorPresets[settings.primaryColor];
    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--accent', colors.accent);
    
    // Apply animations toggle
    if (!settings.animationsEnabled) {
      root.classList.add('no-animations');
    } else {
      root.classList.remove('no-animations');
    }
    
    // Persist settings
    localStorage.setItem('berry_theme', JSON.stringify(settings));
  }, [settings]);

  const updateTheme = (mode: ThemeMode) => {
    setSettings((prev) => ({ ...prev, mode }));
  };

  const updatePrimaryColor = (color: BerryPreset) => {
    setSettings((prev) => ({ ...prev, primaryColor: color }));
  };

  const updateFontFamily = (font: FontFamily) => {
    setSettings((prev) => ({ ...prev, fontFamily: font }));
  };

  const updateFontSize = (size: FontSize) => {
    setSettings((prev) => ({ ...prev, fontSize: size }));
  };

  const toggleAnimations = () => {
    setSettings((prev) => ({ ...prev, animationsEnabled: !prev.animationsEnabled }));
  };

  return (
    <ThemeContext.Provider
      value={{
        settings,
        updateTheme,
        updatePrimaryColor,
        updateFontFamily,
        updateFontSize,
        toggleAnimations,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
