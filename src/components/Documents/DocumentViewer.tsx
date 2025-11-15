import { X, Download, Sparkles } from 'lucide-react';
import { Document } from '../../types';

interface DocumentViewerProps {
  document: Document;
  onClose: () => void;
}

export default function DocumentViewer({ document, onClose }: DocumentViewerProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <h2 className="text-xl font-semibold text-gray-900">{document.name}</h2>
            {document.aiSummary && (
              <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>AI Summary Available</span>
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Download className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* In a real application, this would render the actual document */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 min-h-[500px] flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📄</div>
              <p className="text-gray-600 text-lg mb-2">{document.name}</p>
              <p className="text-gray-500 text-sm">
                Document viewer would display the actual file content here
              </p>
              {document.aiSummary && (
                <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg text-left max-w-2xl mx-auto">
                  <div className="flex items-center space-x-2 mb-2">
                    <Sparkles className="w-5 h-5 text-primary-600" />
                    <h3 className="font-semibold text-primary-900">AI Summary</h3>
                  </div>
                  <p className="text-sm text-primary-800">{document.aiSummary}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>
              <span className="font-medium">Type:</span> {document.type}
            </div>
            <div>
              <span className="font-medium">Size:</span> {(document.size / 1024).toFixed(1)} KB
            </div>
            <div>
              <span className="font-medium">Uploaded:</span> {new Date(document.uploadedAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

