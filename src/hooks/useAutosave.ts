import { useEffect, useRef, useCallback } from 'react';
import { toast } from 'sonner';

interface UseAutosaveOptions<T> {
  data: T;
  key: string;
  delay?: number;
  onSave?: (data: T) => void;
  enabled?: boolean;
}

export function useAutosave<T>({
  data,
  key,
  delay = 500,
  onSave,
  enabled = true,
}: UseAutosaveOptions<T>) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedRef = useRef<string>('');

  const save = useCallback(() => {
    const serialized = JSON.stringify(data);
    if (serialized !== lastSavedRef.current) {
      localStorage.setItem(key, serialized);
      lastSavedRef.current = serialized;
      onSave?.(data);
    }
  }, [data, key, onSave]);

  // Debounced autosave
  useEffect(() => {
    if (!enabled) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      save();
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, delay, enabled, save]);

  // Explicit save function
  const saveNow = useCallback(() => {
    save();
    toast.success('Saved successfully', { duration: 1500 });
  }, [save]);

  // Load data from localStorage
  const load = useCallback((): T | null => {
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  }, [key]);

  return { saveNow, load };
}
