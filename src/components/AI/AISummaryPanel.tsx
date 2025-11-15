import { useState, useEffect } from 'react';
import { Sparkles, Loader, TrendingUp, FileText, Lightbulb } from 'lucide-react';
import { useCaseStore } from '../../store/caseStore';
import { aiAPI } from '../../services/api';

interface AISummaryPanelProps {
  caseId: string;
}

export default function AISummaryPanel({ caseId }: AISummaryPanelProps) {
  const { cases } = useCaseStore();
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<any>(null);
  
  const caseFile = cases.find(c => c.id === caseId);

  useEffect(() => {
    if (caseFile && !summary) {
      loadSummary();
    }
  }, [caseId]);

  const loadSummary = async () => {
    if (!caseFile) return;
    
    setLoading(true);
    try {
      // In a real app, this would call the API
      // const result = await aiAPI.summarizeCase(caseId);
      
      // Simulated AI summary
      setTimeout(() => {
        setSummary({
          summary: `This case involves ${caseFile.caseType.toLowerCase()} matters for ${caseFile.clientName}. The case has been ${caseFile.status} since ${new Date(caseFile.openedDate).toLocaleDateString()}.`,
          keyPoints: [
            `Case type: ${caseFile.caseType}`,
            `Status: ${caseFile.status}`,
            `${caseFile.documents.length} documents on file`,
            `Last updated: ${new Date(caseFile.lastUpdated).toLocaleDateString()}`
          ],
          relevantLaws: [
            'Relevant statute: Contract Law Section 101',
            'Precedent: Similar cases in jurisdiction',
            'Regulatory compliance requirements'
          ],
          recommendations: [
            'Review all case documents for completeness',
            'Schedule follow-up with client',
            'Prepare case timeline and key dates',
            'Consider settlement options if applicable'
          ]
        });
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Error loading summary:', error);
      setLoading(false);
    }
  };

  if (!caseFile) return null;

  return (
    <div className="card bg-gradient-to-br from-primary-50 to-blue-50 border-2 border-primary-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-primary-600" />
          <span>AI Case Summary</span>
        </h2>
        <button
          onClick={loadSummary}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader className="w-8 h-8 text-primary-600 animate-spin" />
          <span className="ml-3 text-gray-600">Generating AI summary...</span>
        </div>
      ) : summary ? (
        <div className="space-y-6">
          {/* Summary */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
              <FileText className="w-5 h-5 text-primary-600" />
              <span>Summary</span>
            </h3>
            <p className="text-gray-700 leading-relaxed">{summary.summary}</p>
          </div>

          {/* Key Points */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <span>Key Points</span>
            </h3>
            <ul className="space-y-2">
              {summary.keyPoints.map((point: string, index: number) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-primary-600 mt-1">•</span>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Relevant Laws */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Relevant Laws & Precedents</h3>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <ul className="space-y-2">
                {summary.relevantLaws.map((law: string, index: number) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start space-x-2">
                    <span className="text-blue-600 mt-1">→</span>
                    <span>{law}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <span>AI Recommendations</span>
            </h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <ul className="space-y-2">
                {summary.recommendations.map((rec: string, index: number) => (
                  <li key={index} className="text-sm text-yellow-900 flex items-start space-x-2">
                    <span className="text-yellow-600 mt-1">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p>Click "Refresh" to generate AI summary</p>
        </div>
      )}
    </div>
  );
}

