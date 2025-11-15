import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCaseStore } from '../store/caseStore';
import { 
  ArrowLeft, 
  Download, 
  Eye, 
  Tag, 
  FileText, 
  Calendar,
  User,
  Sparkles,
  Search
} from 'lucide-react';
import { format } from 'date-fns';
import DocumentViewer from '../components/Documents/DocumentViewer';
import AISummaryPanel from '../components/AI/AISummaryPanel';

export default function CaseDetails() {
  const { id } = useParams<{ id: string }>();
  const { cases, setSelectedCase } = useCaseStore();
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [showAISummary, setShowAISummary] = useState(false);
  
  const caseFile = cases.find(c => c.id === id);

  useEffect(() => {
    if (caseFile) {
      setSelectedCase(caseFile);
    }
  }, [caseFile, setSelectedCase]);

  if (!caseFile) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Case file not found</p>
        <Link to="/cases" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
          Back to Cases
        </Link>
      </div>
    );
  }

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    archived: 'bg-blue-100 text-blue-800',
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/cases" className="text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{caseFile.title}</h1>
            <p className="text-gray-600 mt-1">{caseFile.caseNumber}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowAISummary(!showAISummary)}
            className="btn-primary flex items-center space-x-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>AI Summary</span>
          </button>
        </div>
      </div>

      {/* Case Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <User className="w-5 h-5 text-gray-400" />
            <h3 className="font-semibold text-gray-900">Client</h3>
          </div>
          <p className="text-lg text-gray-700">{caseFile.clientName}</p>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Tag className="w-5 h-5 text-gray-400" />
            <h3 className="font-semibold text-gray-900">Status</h3>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium inline-block ${statusColors[caseFile.status]}`}>
            {caseFile.status}
          </span>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Calendar className="w-5 h-5 text-gray-400" />
            <h3 className="font-semibold text-gray-900">Opened</h3>
          </div>
          <p className="text-lg text-gray-700">{format(new Date(caseFile.openedDate), 'MMM d, yyyy')}</p>
        </div>
      </div>

      {/* AI Summary Panel */}
      {showAISummary && (
        <AISummaryPanel caseId={caseFile.id} />
      )}

      {/* Case Summary */}
      {caseFile.summary && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Case Summary</h2>
          <p className="text-gray-700 leading-relaxed">{caseFile.summary}</p>
        </div>
      )}

      {/* Tags */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Tags</h2>
        <div className="flex flex-wrap gap-2">
          {caseFile.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
          {caseFile.aiTags?.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Documents */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Documents ({caseFile.documents.length})</h2>
          <Link to="/upload" className="text-primary-600 hover:text-primary-700 font-medium">
            Upload More
          </Link>
        </div>

        <div className="space-y-3">
          {caseFile.documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                    <span>{formatFileSize(doc.size)}</span>
                    <span>•</span>
                    <span>Uploaded {format(new Date(doc.uploadedAt), 'MMM d, yyyy')}</span>
                    {doc.aiSummary && (
                      <>
                        <span>•</span>
                        <span className="text-primary-600 flex items-center space-x-1">
                          <Sparkles className="w-3 h-3" />
                          <span>AI Summary Available</span>
                        </span>
                      </>
                    )}
                  </div>
                  {doc.tags && doc.tags.length > 0 && (
                    <div className="flex items-center space-x-2 mt-2">
                      {doc.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setSelectedDocument(doc.id)}
                  className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="View Document"
                >
                  <Eye className="w-5 h-5" />
                </button>
                <button
                  className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="Download"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Document Viewer Modal */}
      {selectedDocument && (
        <DocumentViewer
          document={caseFile.documents.find(d => d.id === selectedDocument)!}
          onClose={() => setSelectedDocument(null)}
        />
      )}
    </div>
  );
}

