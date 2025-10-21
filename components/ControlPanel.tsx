
import React from 'react';
import { SUPPORTED_LANGUAGES } from '../constants';
import { SparklesIcon, WarningIcon } from './icons';

interface ControlPanelProps {
  feedback?: string;
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
  onReview: () => void;
  isReviewing: boolean;
  hasFile: boolean;
  error: string | null;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  feedback,
  selectedLanguage,
  onLanguageChange,
  onReview,
  isReviewing,
  hasFile,
  error,
}) => {
  return (
    <div className="bg-slate-850 rounded-lg p-4 flex flex-col md:flex-row gap-4 h-auto md:h-48 shadow-lg">
      <div className="flex flex-col gap-4 w-full md:w-64">
        <div>
          <label htmlFor="language-select" className="block text-sm font-medium text-slate-300 mb-1">
            Language
          </label>
          <select
            id="language-select"
            value={selectedLanguage}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-sm text-gray-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={onReview}
          disabled={!hasFile || isReviewing}
          className="w-full flex items-center justify-center gap-2 bg-cyan-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-cyan-500 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          <SparklesIcon className="h-5 w-5" />
          {isReviewing ? 'Reviewing...' : 'Review Code'}
        </button>
      </div>
      <div className="flex-grow bg-slate-900/50 rounded-md p-3 overflow-y-auto font-mono text-sm border border-slate-700/50">
        <h3 className="text-sm font-semibold text-gray-200 mb-2 border-b border-slate-700 pb-1">Gemini's Feedback</h3>
        {error ? (
          <div className="text-red-400 flex items-start gap-2">
             <WarningIcon className="h-5 w-5 mt-0.5 flex-shrink-0"/>
             <p>{error}</p>
          </div>
        ) : feedback ? (
          <pre className="whitespace-pre-wrap text-slate-300">{feedback}</pre>
        ) : (
          <p className="text-slate-500">Feedback will appear here after review.</p>
        )}
      </div>
    </div>
  );
};
