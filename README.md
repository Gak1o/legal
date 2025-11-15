# Case File Management System (CFMS)

A comprehensive web-based Case File Management System designed for traditional law firms transitioning from physical archives to digital document management. Built with React, TypeScript, and modern web technologies.

## Features

### Core Functionality
- **Case File Management**: Organize and manage case files with detailed metadata
- **Bulk File Upload**: Upload and digitize multiple documents simultaneously
- **Advanced Search**: Fast, powerful search across cases, documents, and content
- **Document Viewer**: View and manage case documents with metadata

### AI-Powered Features
- **Automated Document Tagging**: AI automatically tags documents based on content analysis
- **Case History Summarization**: AI generates summaries of case histories and key points
- **Predictive Legal Research**: AI-powered research assistance with relevant case law and precedents
- **Smart Recommendations**: Get AI-driven insights and recommendations for case management

### User Interface
- Modern, professional design suitable for law firms
- Responsive layout that works on all devices
- Intuitive navigation and user experience
- Real-time search and filtering

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **date-fns** - Date formatting

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Layout components (Header, Sidebar)
│   ├── Documents/     # Document-related components
│   └── AI/            # AI feature components
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── CaseFiles.tsx
│   ├── CaseDetails.tsx
│   ├── BulkUpload.tsx
│   ├── Search.tsx
│   └── AIAssistant.tsx
├── store/              # State management (Zustand)
├── services/           # API services
├── types/              # TypeScript type definitions
├── data/               # Mock data
└── App.tsx             # Main app component
```

## Features in Detail

### Dashboard
- Overview statistics (total cases, active cases, documents)
- Recent cases with quick access
- Quick actions for bulk upload and AI assistant

### Case Files
- List all case files with filtering and search
- Status indicators (active, closed, archived)
- Case type categorization
- Tag-based organization

### Case Details
- Complete case information
- Document list with metadata
- AI-generated summaries
- Document viewer

### Bulk Upload
- Drag-and-drop file upload
- Multiple file selection
- Progress tracking
- AI-powered digitization and tagging
- Case information form

### Search
- Advanced search across all content
- Multiple filter options (status, type, date range)
- Search type selection (cases, documents, content)

### AI Assistant
- Legal research assistant
- Case insights and recommendations
- Automated tagging information
- Predictive analytics

## API Integration

The system includes a service layer (`src/services/api.ts`) ready for backend integration. The API endpoints are structured for:

- Case file CRUD operations
- Document upload and management
- AI services (tagging, summarization, research)
- Digitization and OCR processing

## Future Enhancements

- Backend API integration
- Real OCR and document processing
- Advanced AI model integration
- User authentication and authorization
- Document versioning
- Collaboration features
- Export and reporting
- Mobile app

## License

This project is created for demonstration purposes.

