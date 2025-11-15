import { create } from 'zustand';
import { CaseFile, SearchFilters } from '../types';
import { mockCaseFiles } from '../data/mockData';

interface CaseStore {
  cases: CaseFile[];
  selectedCase: CaseFile | null;
  searchFilters: SearchFilters;
  isLoading: boolean;
  setCases: (cases: CaseFile[]) => void;
  setSelectedCase: (caseFile: CaseFile | null) => void;
  updateSearchFilters: (filters: Partial<SearchFilters>) => void;
  addCase: (caseFile: CaseFile) => void;
  updateCase: (id: string, updates: Partial<CaseFile>) => void;
  deleteCase: (id: string) => void;
  searchCases: (query: string) => CaseFile[];
}

export const useCaseStore = create<CaseStore>((set, get) => ({
  cases: mockCaseFiles,
  selectedCase: null,
  searchFilters: { query: '' },
  isLoading: false,
  
  setCases: (cases) => set({ cases }),
  
  setSelectedCase: (caseFile) => set({ selectedCase: caseFile }),
  
  updateSearchFilters: (filters) => 
    set((state) => ({
      searchFilters: { ...state.searchFilters, ...filters }
    })),
  
  addCase: (caseFile) => 
    set((state) => ({ cases: [...state.cases, caseFile] })),
  
  updateCase: (id, updates) =>
    set((state) => ({
      cases: state.cases.map((c) => 
        c.id === id ? { ...c, ...updates } : c
      ),
      selectedCase: state.selectedCase?.id === id 
        ? { ...state.selectedCase, ...updates }
        : state.selectedCase
    })),
  
  deleteCase: (id) =>
    set((state) => ({
      cases: state.cases.filter((c) => c.id !== id),
      selectedCase: state.selectedCase?.id === id ? null : state.selectedCase
    })),
  
  searchCases: (query) => {
    const { cases } = get();
    if (!query.trim()) return cases;
    
    const lowerQuery = query.toLowerCase();
    return cases.filter((c) =>
      c.caseNumber.toLowerCase().includes(lowerQuery) ||
      c.title.toLowerCase().includes(lowerQuery) ||
      c.clientName.toLowerCase().includes(lowerQuery) ||
      c.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
      c.aiTags?.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  }
}));

