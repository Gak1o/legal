import { CaseFile } from '../types';

export const mockCaseFiles: CaseFile[] = [
  {
    id: '1',
    caseNumber: 'CF-2024-001',
    title: 'Contract Dispute - TechCorp Inc.',
    clientName: 'TechCorp Inc.',
    status: 'active',
    caseType: 'Contract Law',
    openedDate: '2024-01-15',
    lastUpdated: '2024-12-10',
    documents: [
      {
        id: 'doc-1',
        name: 'Original Contract.pdf',
        type: 'application/pdf',
        size: 245678,
        uploadedAt: '2024-01-15',
        url: '#',
        tags: ['contract', 'original'],
        aiSummary: 'Original service agreement between TechCorp and vendor dated January 2023.'
      },
      {
        id: 'doc-2',
        name: 'Amendment Agreement.pdf',
        type: 'application/pdf',
        size: 189234,
        uploadedAt: '2024-03-20',
        url: '#',
        tags: ['amendment', 'agreement'],
        aiSummary: 'Amendment to original contract modifying payment terms and delivery schedule.'
      }
    ],
    tags: ['contract', 'dispute', 'commercial'],
    aiTags: ['breach-of-contract', 'payment-dispute', 'commercial-law'],
    summary: 'Ongoing contract dispute regarding service delivery and payment terms. Client alleges breach of contract by vendor.'
  },
  {
    id: '2',
    caseNumber: 'CF-2024-002',
    title: 'Employment Discrimination Case',
    clientName: 'Jane Smith',
    status: 'active',
    caseType: 'Employment Law',
    openedDate: '2024-02-10',
    lastUpdated: '2024-12-08',
    documents: [
      {
        id: 'doc-3',
        name: 'EEOC Complaint.pdf',
        type: 'application/pdf',
        size: 156789,
        uploadedAt: '2024-02-10',
        url: '#',
        tags: ['complaint', 'eeoc'],
        aiSummary: 'Formal complaint filed with EEOC alleging workplace discrimination based on age and gender.'
      },
      {
        id: 'doc-4',
        name: 'Employment Records.pdf',
        type: 'application/pdf',
        size: 345678,
        uploadedAt: '2024-02-15',
        url: '#',
        tags: ['employment', 'records'],
        aiSummary: 'Complete employment history including performance reviews, promotions, and disciplinary actions.'
      }
    ],
    tags: ['employment', 'discrimination', 'eeoc'],
    aiTags: ['age-discrimination', 'gender-discrimination', 'employment-law'],
    summary: 'Employment discrimination case involving allegations of age and gender-based discrimination. EEOC complaint filed.'
  },
  {
    id: '3',
    caseNumber: 'CF-2023-045',
    title: 'Real Estate Transaction - Property Sale',
    clientName: 'ABC Properties LLC',
    status: 'closed',
    caseType: 'Real Estate Law',
    openedDate: '2023-06-01',
    lastUpdated: '2023-11-30',
    documents: [
      {
        id: 'doc-5',
        name: 'Purchase Agreement.pdf',
        type: 'application/pdf',
        size: 456789,
        uploadedAt: '2023-06-01',
        url: '#',
        tags: ['purchase', 'agreement'],
        aiSummary: 'Real estate purchase agreement for commercial property located at 123 Main Street.'
      },
      {
        id: 'doc-6',
        name: 'Title Report.pdf',
        type: 'application/pdf',
        size: 234567,
        uploadedAt: '2023-06-15',
        url: '#',
        tags: ['title', 'report'],
        aiSummary: 'Title insurance report confirming clear title with no liens or encumbrances.'
      }
    ],
    tags: ['real-estate', 'transaction', 'commercial'],
    aiTags: ['property-sale', 'commercial-real-estate', 'transaction-law'],
    summary: 'Successfully closed commercial real estate transaction. All documentation completed and property transferred.'
  },
  {
    id: '4',
    caseNumber: 'CF-2024-003',
    title: 'Intellectual Property - Patent Infringement',
    clientName: 'InnovateTech Solutions',
    status: 'active',
    caseType: 'Intellectual Property',
    openedDate: '2024-03-05',
    lastUpdated: '2024-12-09',
    documents: [
      {
        id: 'doc-7',
        name: 'Patent Documentation.pdf',
        type: 'application/pdf',
        size: 567890,
        uploadedAt: '2024-03-05',
        url: '#',
        tags: ['patent', 'documentation'],
        aiSummary: 'Complete patent documentation including claims, specifications, and prior art references.'
      },
      {
        id: 'doc-8',
        name: 'Infringement Analysis.pdf',
        type: 'application/pdf',
        size: 345678,
        uploadedAt: '2024-04-10',
        url: '#',
        tags: ['infringement', 'analysis'],
        aiSummary: 'Detailed analysis comparing accused product with patent claims, identifying potential infringement.'
      }
    ],
    tags: ['patent', 'infringement', 'ip'],
    aiTags: ['patent-infringement', 'intellectual-property', 'technology-patent'],
    summary: 'Active patent infringement case. Client alleges competitor is infringing on their patented technology.'
  }
];

