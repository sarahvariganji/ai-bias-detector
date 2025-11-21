import React, { useState } from 'react';
import { Sparkles, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { analyzeTextForBias } from '../services/geminiService';
import { AnalysisStatus, BiasAnalysisResult } from '../types';

const BiasAnalyzer: React.FC = () => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<BiasAnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    
    setStatus(AnalysisStatus.LOADING);
    try {
      const data = await analyzeTextForBias(input);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (e) {
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const sampleText = "We are looking for a young, energetic rockstar developer to join our brotherhood. The ideal candidate is a digital native who thrives in high-pressure environments.";

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      <div className="p-6 md:p-8 bg-gradient-to-r from-indigo-600 to-violet-600">
        <div className="flex items-center text-white mb-4">
          <Sparkles className="h-6 w-6 mr-2" />
          <h3 className="text-2xl font-bold">AI Bias Detector</h3>
        </div>
        <p className="text-indigo-100">
          Experience Gemini 2.5 Flash in action. Paste a job description or user story below to detect potential bias in real-time.
        </p>
      </div>

      <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">Input Text</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter text here to analyze for bias..."
            className="w-full h-64 p-4 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all font-mono text-sm"
          />
          <div className="flex gap-3">
            <button
              onClick={handleAnalyze}
              disabled={status === AnalysisStatus.LOADING || !input.trim()}
              className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              {status === AnalysisStatus.LOADING ? (
                <>
                  <RefreshCw className="animate-spin h-5 w-5 mr-2" /> Analyzing...
                </>
              ) : (
                'Analyze Content'
              )}
            </button>
            <button
              onClick={() => setInput(sampleText)}
              className="px-4 py-3 text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors"
            >
              Load Sample
            </button>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg border border-slate-200 p-6 relative min-h-[300px]">
          {status === AnalysisStatus.IDLE && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
              <BrainCircuitIcon className="h-16 w-16 mb-4 opacity-20" />
              <p>Results will appear here after analysis.</p>
            </div>
          )}

          {status === AnalysisStatus.ERROR && (
            <div className="flex flex-col items-center justify-center h-full text-red-500">
              <AlertTriangle className="h-12 w-12 mb-2" />
              <p>An error occurred. Please check your connection and try again.</p>
            </div>
          )}

          {status === AnalysisStatus.SUCCESS && result && (
            <div className="animate-fade-in space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Bias Risk Score</span>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  result.score < 30 ? 'bg-green-100 text-green-800' : 
                  result.score < 70 ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-red-100 text-red-800'
                }`}>
                  {result.score}/100
                </span>
              </div>
              
              <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div 
                  className={`h-2.5 rounded-full transition-all duration-1000 ${
                    result.score < 30 ? 'bg-green-500' : 
                    result.score < 70 ? 'bg-yellow-500' : 
                    'bg-red-500'
                  }`} 
                  style={{ width: `${result.score}%` }}
                ></div>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Analysis</h4>
                <p className="text-slate-700 text-sm leading-relaxed bg-white p-3 rounded border border-slate-100">
                  {result.explanation}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Suggestions</h4>
                <ul className="space-y-2">
                  {result.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-600">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BrainCircuitIcon = ({ className }: { className?: string }) => (
    <svg 
      className={className}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 5a3 3 0 1 0-5.997.6L2 12l4.003 6.4A3 3 0 1 0 12 19a3 3 0 1 0 5.997-.6L22 12l-4.003-6.4A3 3 0 1 0 12 5Z"/>
      <path d="M12 5v14"/>
      <path d="m12 12 4 4"/>
      <path d="m12 12-4 4"/>
    </svg>
);

export default BiasAnalyzer;