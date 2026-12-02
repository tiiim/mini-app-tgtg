import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { ScheduleDraft, formatDateKey, sortDates, uniqueDates } from '../data/schedule';
import { scheduleService } from '../services/scheduleService';

interface ScheduleDraftContextType {
  draft: ScheduleDraft;
  isLoading: boolean;
  error: string | null;
  // Действия с черновиком
  toggleDate: (date: Date) => void;
  addDate: (date: Date) => void;
  removeDate: (date: Date) => void;
  clearDraft: () => void;
  setDates: (dates: Date[]) => void;
  saveDraft: () => Promise<void>;
  // Утилиты
  isDateSelected: (date: Date) => boolean;
  getSelectedCount: () => number;
  getSelectedCountForMonth: (year: number, month: number) => number;
}

const ScheduleDraftContext = createContext<ScheduleDraftContextType | null>(null);

export function ScheduleDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<ScheduleDraft>({ selectedDates: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Загрузка черновика при монтировании
  useEffect(() => {
    loadDraft();
  }, []);

  const loadDraft = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const savedDraft = await scheduleService.getDraft();
      // Нормализация: сортировка и удаление дубликатов
      const normalizedDates = sortDates(uniqueDates(savedDraft.selectedDates));
      setDraft({ selectedDates: normalizedDates });
    } catch (err) {
      console.error('[ScheduleDraft] Ошибка загрузки черновика:', err);
      setError('Не удалось загрузить черновик');
      setDraft({ selectedDates: [] });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveDraft = useCallback(async () => {
    setError(null);
    try {
      await scheduleService.saveDraft(draft);
    } catch (err) {
      console.error('[ScheduleDraft] Ошибка сохранения черновика:', err);
      setError('Не удалось сохранить черновик');
    }
  }, [draft]);

  const clearDraft = useCallback(() => {
    setDraft({ selectedDates: [] });
    scheduleService.clearDraft();
  }, []);

  const toggleDate = useCallback((date: Date) => {
    const dateKey = formatDateKey(date);
    setDraft(prev => {
      const isSelected = prev.selectedDates.includes(dateKey);
      let newDates: string[];
      if (isSelected) {
        newDates = prev.selectedDates.filter(d => d !== dateKey);
      } else {
        newDates = [...prev.selectedDates, dateKey];
      }
      return { selectedDates: sortDates(uniqueDates(newDates)) };
    });
  }, []);

  const addDate = useCallback((date: Date) => {
    const dateKey = formatDateKey(date);
    setDraft(prev => {
      if (prev.selectedDates.includes(dateKey)) return prev;
      return { selectedDates: sortDates([...prev.selectedDates, dateKey]) };
    });
  }, []);

  const removeDate = useCallback((date: Date) => {
    const dateKey = formatDateKey(date);
    setDraft(prev => ({
      selectedDates: prev.selectedDates.filter(d => d !== dateKey),
    }));
  }, []);

  const setDates = useCallback((dates: Date[]) => {
    const dateKeys = sortDates(uniqueDates(dates.map(formatDateKey)));
    setDraft({ selectedDates: dateKeys });
  }, []);

  const isDateSelected = useCallback((date: Date) => {
    return draft.selectedDates.includes(formatDateKey(date));
  }, [draft]);

  const getSelectedCount = useCallback(() => {
    return draft.selectedDates.length;
  }, [draft]);

  const getSelectedCountForMonth = useCallback((year: number, month: number) => {
    const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
    return draft.selectedDates.filter(d => d.startsWith(monthKey)).length;
  }, [draft]);

  return (
    <ScheduleDraftContext.Provider value={{
      draft,
      isLoading,
      error,
      toggleDate,
      addDate,
      removeDate,
      clearDraft,
      setDates,
      saveDraft,
      isDateSelected,
      getSelectedCount,
      getSelectedCountForMonth,
    }}>
      {children}
    </ScheduleDraftContext.Provider>
  );
}

export function useScheduleDraft() {
  const context = useContext(ScheduleDraftContext);
  if (!context) {
    throw new Error('useScheduleDraft must be used within a ScheduleDraftProvider');
  }
  return context;
}