import { useState } from 'react';
import { useCaseStore } from '../store/caseStore';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, Filter, FileText, Tag } from 'lucide-react';
import { format } from 'date-fns';

export default function Search() {
  const { cases } = useCaseStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'all' | 'cases' | 'documents' | 'content'>('all');
  const [filters, setFilters] = useState({
    status: '',
    caseType: '',
    dateRange: { start: '', end: '' },
  });

  // Advanced search logic
  const performSearch = () => {
    if (!searchQuery.trim()) return cases;

    const query = searchQuery.toLowerCase();
    const results = cases.filter((caseFile) => {
      // Case-level search
      const matchesCase = 
        caseFile.caseNumber.toLowerCase().includes(query) ||
        caseFile.title.toLowerCase().includes(query) ||
        caseFile.clientName.toLowerCase().includes(query) ||
        caseFile.summary?.toLowerCase().includes(query) ||
        caseFile.tags.some(tag => tag.toLowerCase().includes(query)) ||
        caseFile.aiTags?.some(tag => tag.toLowerCase().includes(query));

      // Document-level search
      const matchesDocuments = caseFile.documents.some(doc =>
        doc.name.toLowerCase().includes(query) ||
        doc.aiSummary?.toLowerCase().includes(query) ||
        doc.tags?.some(tag => tag.toLowerCase().includes(query))
      );

      // Apply search type filter
      if (searchType === 'cases') return matchesCase;
      if (searchType === 'documents') return matchesDocuments;
      if (searchType === 'content') return caseFile.summary?.toLowerCase().includes(query) || 
                                         caseFile.documents.some(d => d.aiSummary?.toLowerCase().includes(query));
      
      return matchesCase || matchesDocuments;
    });

    // Apply additional filters
    return results.filter((caseFile) => {
      if (filters.status && caseFile.status !== filters.status) return false;
      if (filters.caseType && caseFile.caseType !== filters.caseType) return false;
      if (filters.dateRange.start && new Date(caseFile.openedDate) < new Date(filters.dateRange.start)) return false;
      if (filters.dateRange.end && new Date(caseFile.openedDate) > new Date(filters.dateRange.end)) return false;
      return true;
    });
  };

  const searchResults = performSearch();

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    archived: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Advanced Search</h1>
        <p className="text-gray-600 mt-2">Search across cases, documents, and content with advanced filters</p>
      </div>

      {/* Search Bar */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search cases, documents, content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value as any)}
            className="input-field w-48"
          >
            <option value="all">All</option>
            <option value="cases">Cases Only</option>
            <option value="documents">Documents Only</option>
            <option value="content">Content Only</option>
          </select>
        </div>

        {/* Advanced Filters */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <h3 className="font-semibold text-gray-900">Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="input-field"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="closed">Closed</option>
              <option value="archived">Archived</option>
            </select>
            
            <select
              value={filters.caseType}
              onChange={(e) => setFilters({ ...filters, caseType: e.target.value })}
              className="input-field"
            >
              <option value="">All Types</option>
              <option value="Contract Law">Contract Law</option>
              <option value="Employment Law">Employment Law</option>
              <option value="Real Estate Law">Real Estate Law</option>
              <option value="Intellectual Property">Intellectual Property</option>
            </select>
            
            <input
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => setFilters({ ...filters, dateRange: { ...filters.dateRange, start: e.target.value } })}
              className="input-field"
              placeholder="Start Date"
            />
            
            <input
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => setFilters({ ...filters, dateRange: { ...filters.dateRange, end: e.target.value } })}
              className="input-field"
              placeholder="End Date"
            />
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {searchQuery ? `${searchResults.length} Results` : 'Enter a search query'}
          </h2>
        </div>

        {searchQuery && searchResults.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No results found</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your search terms or filters</p>
          </div>
        ) : searchQuery ? (
          <div className="space-y-4">
            {searchResults.map((caseFile) => (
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
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">{caseFile.summary}</p>
                    )}
                    <div className="flex items-center space-x-2">
                      {caseFile.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded flex items-center space-x-1"
                        >
                          <Tag className="w-3 h-3" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 text-sm text-gray-500">
                      {caseFile.documents.length} documents
                    </div>
                  </div>
                  <div className="text-right text-sm text-gray-500 ml-6">
                    <div>Last updated</div>
                    <div className="font-medium">{format(new Date(caseFile.lastUpdated), 'MMM d, yyyy')}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <SearchIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>Start typing to search across all cases and documents</p>
          </div>
        )}
      </div>
    </div>
  );
}

