import axios from 'axios';
import { CaseFile, Document, AISummary } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Case Files API
export const caseFilesAPI = {
  getAll: async (): Promise<CaseFile[]> => {
    const response = await api.get('/cases');
    return response.data;
  },
  
  getById: async (id: string): Promise<CaseFile> => {
    const response = await api.get(`/cases/${id}`);
    return response.data;
  },
  
  create: async (caseFile: Partial<CaseFile>): Promise<CaseFile> => {
    const response = await api.post('/cases', caseFile);
    return response.data;
  },
  
  update: async (id: string, updates: Partial<CaseFile>): Promise<CaseFile> => {
    const response = await api.put(`/cases/${id}`, updates);
    return response.data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/cases/${id}`);
  },
  
  search: async (query: string, filters?: any): Promise<CaseFile[]> => {
    const response = await api.get('/cases/search', {
      params: { q: query, ...filters }
    });
    return response.data;
  }
};

// Documents API
export const documentsAPI = {
  upload: async (caseId: string, file: File): Promise<Document> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('caseId', caseId);
    
    const response = await api.post(`/cases/${caseId}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
  
  bulkUpload: async (caseId: string, files: File[]): Promise<Document[]> => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    formData.append('caseId', caseId);
    
    const response = await api.post(`/cases/${caseId}/documents/bulk`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
  
  delete: async (caseId: string, documentId: string): Promise<void> => {
    await api.delete(`/cases/${caseId}/documents/${documentId}`);
  },
  
  getById: async (caseId: string, documentId: string): Promise<Document> => {
    const response = await api.get(`/cases/${caseId}/documents/${documentId}`);
    return response.data;
  }
};

// AI Services API
export const aiAPI = {
  generateTags: async (documentId: string, content: string): Promise<string[]> => {
    const response = await api.post('/ai/tags', { documentId, content });
    return response.data.tags;
  },
  
  summarizeDocument: async (documentId: string, content: string): Promise<string> => {
    const response = await api.post('/ai/summarize', { documentId, content });
    return response.data.summary;
  },
  
  summarizeCase: async (caseId: string): Promise<AISummary> => {
    const response = await api.post(`/ai/cases/${caseId}/summarize`);
    return response.data;
  },
  
  legalResearch: async (query: string, caseContext?: string): Promise<any> => {
    const response = await api.post('/ai/research', { query, caseContext });
    return response.data;
  },
  
  predictOutcome: async (caseId: string): Promise<any> => {
    const response = await api.post(`/ai/cases/${caseId}/predict`);
    return response.data;
  }
};

// OCR and Digitization API
export const digitizationAPI = {
  processDocument: async (file: File): Promise<{ text: string; metadata: any }> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/digitization/process', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
  
  bulkProcess: async (files: File[]): Promise<any[]> => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    
    const response = await api.post('/digitization/bulk-process', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};

export default api;

