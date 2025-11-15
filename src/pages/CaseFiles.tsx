import { useState } from 'react';
import { useCaseStore } from '../store/caseStore';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, FileText } from 'lucide-react';
import { format } from 'date-fns';

export default function CaseFiles() {
  const { cases, updateSearchFilters, searchFilters } = useCaseStore();
  const [searchQuery, setSearchQuery] = useState(searchFilters.query);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [caseTypeFilter, setCaseTypeFilter] = useState<string>('all');

  const filteredCases = cases.filter((caseFile) => {
    const matchesSearch = !searchQuery || 
      caseFile.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseFile.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseFile.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || caseFile.status === statusFilter;
    const matchesType = caseTypeFilter === 'all' || caseFile.caseType === caseTypeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateSearchFilters({ query });
  };

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    archived: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Case Files</h1>
          <p className="text-gray-600 mt-2">Manage and search all case files</p>
        </div>
        <Link to="/upload" className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>New Case</span>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search cases by number, title, or client..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          <div className="flex gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="closed">Closed</option>
              <option value="archived">Archived</option>
            </select>
            
            <select
              value={caseTypeFilter}
              onChange={(e) => setCaseTypeFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Types</option>
              <option value="Contract Law">Contract Law</option>
              <option value="Employment Law">Employment Law</option>
              <option value="Real Estate Law">Real Estate Law</option>
              <option value="Intellectual Property">Intellectual Property</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cases List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {filteredCases.length} {filteredCases.length === 1 ? 'Case' : 'Cases'} Found
          </h2>
        </div>

        {filteredCases.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No cases found</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCases.map((caseFile) => (
              <Link
                key={caseFile.id}
                to={`/cases/${caseFile.id}`}
                className="block p-6 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{caseFile.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[caseFile.status]}`}>
                        {caseFile.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span className="font-mono">{caseFile.caseNumber}</span>
                      <span>•</span>
                      <span>{caseFile.clientName}</span>
                      <span>•</span>
                      <span>{caseFile.caseType}</span>
                    </div>
                    {caseFile.summary && (
                      <p className="text-sm text-gray-600 line-clamp-2">{caseFile.summary}</p>
                    )}
                    <div className="flex items-center space-x-2 mt-4">
                      {caseFile.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {caseFile.aiTags?.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded"
                        >
                          AI: {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right ml-6">
                    <div className="text-sm text-gray-500 mb-2">
                      <div>Last updated</div>
                      <div className="font-medium">{format(new Date(caseFile.lastUpdated), 'MMM d, yyyy')}</div>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <FileText className="w-4 h-4" />
                      <span>{caseFile.documents.length} docs</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

