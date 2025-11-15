import { useState } from 'react';
import { Sparkles, FileText, Search, TrendingUp, Lightbulb, MessageSquare } from 'lucide-react';
import { useCaseStore } from '../store/caseStore';
import { Link } from 'react-router-dom';

export default function AIAssistant() {
  const { cases } = useCaseStore();
  const [researchQuery, setResearchQuery] = useState('');
  const [researchResults, setResearchResults] = useState<any>(null);
  const [selectedCase, setSelectedCase] = useState<string>('');

  const handleResearch = () => {
    if (!researchQuery.trim()) return;
    
    // Simulate AI research
    setResearchResults({
      query: researchQuery,
      relevantCases: cases.slice(0, 3),
      legalPrecedents: [
        {
          title: 'Contract Breach - Payment Terms',
          citation: 'Smith v. Jones, 2023 WL 123456',
          relevance: 'High',
          summary: 'Similar case involving payment term disputes in service contracts.'
        },
        {
          title: 'Commercial Contract Enforcement',
          citation: 'ABC Corp v. XYZ Inc, 2022 WL 789012',
          relevance: 'Medium',
          summary: 'Precedent on enforcing commercial service agreements.'
        }
      ],
      recommendations: [
        'Review payment terms in original contract',
        'Gather evidence of service delivery',
        'Consider mediation before litigation',
        'Review similar case outcomes in your jurisdiction'
      ],
      keyInsights: [
        'Similar cases show 65% settlement rate before trial',
        'Payment disputes typically resolve in 3-6 months',
        'Documentation of service delivery is critical'
      ]
    });
  };

  const activeCases = cases.filter(c => c.status === 'active');
  const casesNeedingAttention = activeCases.filter(c => {
    const daysSinceUpdate = (Date.now() - new Date(c.lastUpdated).getTime()) / (1000 * 60 * 60 * 24);
    return daysSinceUpdate > 30;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
          <Sparkles className="w-8 h-8 text-primary-600" />
          <span>AI Legal Assistant</span>
        </h1>
        <p className="text-gray-600 mt-2">
          Get AI-powered insights, research assistance, and case analysis
        </p>
      </div>

      {/* AI Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-primary-600 p-3 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-primary-900">Auto Tagging</h3>
          </div>
          <p className="text-sm text-primary-700 mb-4">
            Documents are automatically tagged using AI analysis of content, making search and organization effortless.
          </p>
          <div className="text-xs text-primary-600">
            ✓ Active on all uploads
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Search className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-purple-900">Legal Research</h3>
          </div>
          <p className="text-sm text-purple-700 mb-4">
            Get AI-powered research assistance with relevant case law, precedents, and legal insights.
          </p>
          <div className="text-xs text-purple-600">
            ✓ Available for all cases
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-600 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-green-900">Case Predictions</h3>
          </div>
          <p className="text-sm text-green-700 mb-4">
            AI analyzes case history and similar cases to provide outcome predictions and recommendations.
          </p>
          <div className="text-xs text-green-600">
            ✓ Beta feature
          </div>
        </div>
      </div>

      {/* Legal Research Assistant */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Search className="w-6 h-6 text-primary-600" />
          <span>Legal Research Assistant</span>
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Research Query
            </label>
            <textarea
              value={researchQuery}
              onChange={(e) => setResearchQuery(e.target.value)}
              placeholder="Enter your legal research question or topic..."
              className="input-field min-h-[100px]"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Related Case (Optional)
            </label>
            <select
              value={selectedCase}
              onChange={(e) => setSelectedCase(e.target.value)}
              className="input-field"
            >
              <option value="">Select a case for context</option>
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.caseNumber} - {c.title}
                </option>
              ))}
            </select>
          </div>
          
          <button
            onClick={handleResearch}
            className="btn-primary flex items-center space-x-2"
          >
            <Search className="w-5 h-5" />
            <span>Research</span>
          </button>
        </div>

        {/* Research Results */}
        {researchResults && (
          <div className="mt-6 space-y-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Research Results</h3>
            
            {/* Legal Precedents */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                <FileText className="w-5 h-5 text-primary-600" />
                <span>Relevant Legal Precedents</span>
              </h4>
              <div className="space-y-3">
                {researchResults.legalPrecedents.map((precedent: any, index: number) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-semibold text-gray-900">{precedent.title}</h5>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        precedent.relevance === 'High' ? 'bg-red-100 text-red-800' :
                        precedent.relevance === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {precedent.relevance}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 font-mono mb-2">{precedent.citation}</p>
                    <p className="text-sm text-gray-700">{precedent.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-yellow-600" />
                <span>Recommendations</span>
              </h4>
              <ul className="space-y-2">
                {researchResults.recommendations.map((rec: string, index: number) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-primary-600 mt-1">•</span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Insights */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span>Key Insights</span>
              </h4>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <ul className="space-y-2">
                  {researchResults.keyInsights.map((insight: string, index: number) => (
                    <li key={index} className="text-sm text-blue-900 flex items-start space-x-2">
                      <span className="text-blue-600 mt-1">→</span>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Case Insights */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 text-primary-600" />
          <span>Case Insights</span>
        </h2>
        
        {casesNeedingAttention.length > 0 && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold text-yellow-900 mb-2">
              Cases Needing Attention ({casesNeedingAttention.length})
            </h3>
            <p className="text-sm text-yellow-800 mb-3">
              These active cases haven't been updated in over 30 days.
            </p>
            <div className="space-y-2">
              {casesNeedingAttention.slice(0, 3).map((c) => (
                <Link
                  key={c.id}
                  to={`/cases/${c.id}`}
                  className="block text-sm text-yellow-900 hover:text-yellow-700"
                >
                  {c.caseNumber} - {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Total Cases Analyzed</h3>
            <p className="text-3xl font-bold text-primary-600">{cases.length}</p>
            <p className="text-sm text-gray-600 mt-1">With AI-powered insights</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Documents Tagged</h3>
            <p className="text-3xl font-bold text-primary-600">
              {cases.reduce((acc, c) => acc + c.documents.length, 0)}
            </p>
            <p className="text-sm text-gray-600 mt-1">Automatically tagged by AI</p>
          </div>
        </div>
      </div>
    </div>
  );
}

