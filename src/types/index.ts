export interface CaseFile {
  id: string;
  caseNumber: string;
  title: string;
  clientName: string;
  status: 'active' | 'closed' | 'archived';
  caseType: string;
  openedDate: string;
  lastUpdated: string;
  documents: Document[];
  tags: string[];
  summary?: string;
  aiTags?: string[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  url: string;
  tags?: string[];
  aiSummary?: string;
}

export interface SearchFilters {
  query: string;
  status?: string;
  caseType?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  tags?: string[];
}

export interface AISummary {
  summary: string;
  keyPoints: string[];
  relevantLaws: string[];
  recommendations: string[];
}

