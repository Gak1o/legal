import { useState, useCallback } from 'react';
import { Upload, FileText, X, CheckCircle, Sparkles, Loader } from 'lucide-react';
import { useCaseStore } from '../store/caseStore';
import { Document } from '../types';

export default function BulkUpload() {
  const { addCase } = useCaseStore();
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [caseInfo, setCaseInfo] = useState({
    caseNumber: '',
    title: '',
    clientName: '',
    caseType: '',
  });
  const [enableAI, setEnableAI] = useState(true);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...droppedFiles]);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const simulateUpload = async (file: File, index: number): Promise<Document> => {
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          const current = prev[file.name] || 0;
          const newProgress = Math.min(current + 10, 100);
          
          if (newProgress === 100) {
            clearInterval(interval);
            resolve({
              id: `doc-${Date.now()}-${index}`,
              name: file.name,
              type: file.type,
              size: file.size,
              uploadedAt: new Date().toISOString(),
              url: '#',
              tags: enableAI ? ['auto-tagged', 'digitized'] : [],
              aiSummary: enableAI ? `AI-generated summary for ${file.name}` : undefined,
            });
          }
          
          return { ...prev, [file.name]: newProgress };
        });
      }, 200);
    });
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    if (!caseInfo.caseNumber || !caseInfo.title || !caseInfo.clientName) {
      alert('Please fill in all required case information');
      return;
    }

    setUploading(true);
    setUploadProgress({});

    try {
      // Simulate bulk upload with progress
      const uploadedDocuments: Document[] = [];
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const doc = await simulateUpload(file, i);
        uploadedDocuments.push(doc);
        setUploadedFiles((prev) => [...prev, file.name]);
      }

      // Create new case with uploaded documents
      const newCase = {
        id: `case-${Date.now()}`,
        caseNumber: caseInfo.caseNumber,
        title: caseInfo.title,
        clientName: caseInfo.clientName,
        status: 'active' as const,
        caseType: caseInfo.caseType || 'General',
        openedDate: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        documents: uploadedDocuments,
        tags: [],
        aiTags: enableAI ? uploadedDocuments.flatMap(d => d.tags || []) : [],
        summary: enableAI ? `AI-generated case summary for ${caseInfo.title}` : undefined,
      };

      addCase(newCase);
      
      // Reset form
      setFiles([]);
      setCaseInfo({ caseNumber: '', title: '', clientName: '', caseType: '' });
      setUploadedFiles([]);
      setUploadProgress({});
      
      alert(`Successfully uploaded ${uploadedDocuments.length} documents and created case ${caseInfo.caseNumber}`);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Error uploading files. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bulk Upload & Digitization</h1>
        <p className="text-gray-600 mt-2">
          Upload multiple case files at once. AI-powered digitization and tagging will be applied automatically.
        </p>
      </div>

      {/* Case Information */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Case Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Case Number *
            </label>
            <input
              type="text"
              value={caseInfo.caseNumber}
              onChange={(e) => setCaseInfo({ ...caseInfo, caseNumber: e.target.value })}
              className="input-field"
              placeholder="CF-2024-XXX"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Case Title *
            </label>
            <input
              type="text"
              value={caseInfo.title}
              onChange={(e) => setCaseInfo({ ...caseInfo, title: e.target.value })}
              className="input-field"
              placeholder="Enter case title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client Name *
            </label>
            <input
              type="text"
              value={caseInfo.clientName}
              onChange={(e) => setCaseInfo({ ...caseInfo, clientName: e.target.value })}
              className="input-field"
              placeholder="Enter client name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Case Type
            </label>
            <select
              value={caseInfo.caseType}
              onChange={(e) => setCaseInfo({ ...caseInfo, caseType: e.target.value })}
              className="input-field"
            >
              <option value="">Select case type</option>
              <option value="Contract Law">Contract Law</option>
              <option value="Employment Law">Employment Law</option>
              <option value="Real Estate Law">Real Estate Law</option>
              <option value="Intellectual Property">Intellectual Property</option>
              <option value="Criminal Law">Criminal Law</option>
              <option value="Family Law">Family Law</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center space-x-2">
          <input
            type="checkbox"
            id="enableAI"
            checked={enableAI}
            onChange={(e) => setEnableAI(e.target.checked)}
            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
          />
          <label htmlFor="enableAI" className="text-sm text-gray-700 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-primary-600" />
            <span>Enable AI-powered tagging and summarization</span>
          </label>
        </div>
      </div>

      {/* File Upload Area */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Files</h2>
        
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-primary-400 transition-colors"
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">
            Drag and drop files here, or click to select
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Supports PDF, DOC, DOCX, images, and more
          </p>
          <input
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            id="file-input"
          />
          <label
            htmlFor="file-input"
            className="btn-primary inline-block cursor-pointer"
          >
            Select Files
          </label>
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="font-semibold text-gray-900">
              Selected Files ({files.length})
            </h3>
            {files.map((file, index) => {
              const progress = uploadProgress[file.name] || 0;
              const isUploaded = uploadedFiles.includes(file.name);
              
              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <FileText className="w-8 h-8 text-primary-600" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-600">{formatFileSize(file.size)}</p>
                      {uploading && !isUploaded && (
                        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}
                      {isUploaded && (
                        <div className="mt-2 flex items-center space-x-2 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">Uploaded</span>
                        </div>
                      )}
                    </div>
                  </div>
                  {!uploading && (
                    <button
                      onClick={() => removeFile(index)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Upload Button */}
        {files.length > 0 && !uploading && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleUpload}
              className="btn-primary flex items-center space-x-2"
            >
              <Upload className="w-5 h-5" />
              <span>Upload {files.length} {files.length === 1 ? 'File' : 'Files'}</span>
            </button>
          </div>
        )}

        {uploading && (
          <div className="mt-6 flex items-center justify-center space-x-2 text-primary-600">
            <Loader className="w-5 h-5 animate-spin" />
            <span>Processing files with AI digitization...</span>
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="card bg-blue-50 border border-blue-200">
        <div className="flex items-start space-x-3">
          <Sparkles className="w-6 h-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">AI-Powered Features</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Automatic OCR and text extraction from scanned documents</li>
              <li>• Intelligent document tagging based on content analysis</li>
              <li>• Case history summarization</li>
              <li>• Metadata extraction and organization</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

