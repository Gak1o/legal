import { useCaseStore } from '../store/caseStore';
import { 
  FolderOpen, 
  FileText, 
  TrendingUp, 
  Clock,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { cases } = useCaseStore();
  
  const stats = {
    total: cases.length,
    active: cases.filter(c => c.status === 'active').length,
    closed: cases.filter(c => c.status === 'closed').length,
    totalDocuments: cases.reduce((acc, c) => acc + c.documents.length, 0),
  };
  
  const recentCases = cases
    .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    .slice(0, 5);
  
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    archived: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's an overview of your case files.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Cases</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
            </div>
            <div className="bg-primary-100 p-3 rounded-lg">
              <FolderOpen className="w-8 h-8 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Cases</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.active}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Documents</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalDocuments}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Closed Cases</p>
              <p className="text-3xl font-bold text-gray-600 mt-2">{stats.closed}</p>
            </div>
            <div className="bg-gray-100 p-3 rounded-lg">
              <CheckCircle className="w-8 h-8 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Cases */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Recent Cases</h2>
          <Link to="/cases" className="text-primary-600 hover:text-primary-700 font-medium">
            View All
          </Link>
        </div>
        
        <div className="space-y-4">
          {recentCases.map((caseFile) => (
            <Link
              key={caseFile.id}
              to={`/cases/${caseFile.id}`}
              className="block p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="font-semibold text-gray-900">{caseFile.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[caseFile.status]}`}>
                      {caseFile.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{caseFile.caseNumber} • {caseFile.clientName}</p>
                  <p className="text-sm text-gray-500 mt-2">{caseFile.caseType}</p>
                </div>
                <div className="text-right text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{format(new Date(caseFile.lastUpdated), 'MMM d, yyyy')}</span>
                  </div>
                  <p className="mt-1">{caseFile.documents.length} documents</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-gradient-to-br from-primary-50 to-primary-100">
          <h3 className="text-lg font-semibold text-primary-900 mb-2">Bulk Upload Files</h3>
          <p className="text-sm text-primary-700 mb-4">
            Digitize and import multiple case files at once with AI-powered tagging.
          </p>
          <Link to="/upload" className="btn-primary inline-block">
            Start Upload
          </Link>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
          <h3 className="text-lg font-semibold text-purple-900 mb-2">AI Assistant</h3>
          <p className="text-sm text-purple-700 mb-4">
            Get AI-powered summaries, research assistance, and case insights.
          </p>
          <Link to="/ai-assistant" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium inline-block">
            Open Assistant
          </Link>
        </div>
      </div>
    </div>
  );
}

