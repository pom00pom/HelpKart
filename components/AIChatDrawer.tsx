
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { MOCK_PROVIDERS } from '../constants';

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: string;
  t: (key: string) => string;
}

export const AIChatDrawer: React.FC<AIChatDrawerProps> = ({ isOpen, onClose, language, t }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setResponse(null);
    try {
      const result = await geminiService.recommendProviders(query, MOCK_PROVIDERS, language);
      setResponse(result || "I couldn't find a specific recommendation.");
    } catch (error) {
      setResponse("Sorry, I'm having trouble connecting right now.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col transform transition-transform duration-300">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-blue-600 text-white">
          <h2 className="text-lg font-bold flex items-center">
            <span className="mr-2">✨</span> {t('aiMatchmaker')}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-blue-700 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl text-slate-700 dark:text-slate-300 text-sm leading-relaxed border border-slate-200 dark:border-slate-700">
            {t('aiIntro')}
          </div>

          {response && (
            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl text-slate-800 dark:text-slate-100 text-sm leading-relaxed border border-blue-100 dark:border-blue-900/50 whitespace-pre-wrap">
              {response}
            </div>
          )}

          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="How can I help you?"
              className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white text-sm"
            />
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:bg-blue-400"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
