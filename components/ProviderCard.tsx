
import React from 'react';
import { ServiceProvider } from '../types';

interface ProviderCardProps {
  provider: ServiceProvider;
  onContact: (provider: ServiceProvider) => void;
  t: (key: string) => string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ 
  provider, 
  onContact, 
  t, 
  isFavorite, 
  onToggleFavorite 
}) => {
  const heroColors = {
    Gold: 'bg-amber-100 text-amber-700 border-amber-200',
    Silver: 'bg-slate-100 text-slate-700 border-slate-200',
    Bronze: 'bg-orange-100 text-orange-700 border-orange-200',
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full relative">
      <div className="relative h-44 overflow-hidden">
        <img 
          src={provider.imageUrl} 
          alt={provider.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Verification Overlay Badge */}
        {provider.isVerified && (
          <div className="absolute top-3 right-3 bg-blue-600/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1.5 shadow-lg border border-blue-400/30 animate-in fade-in slide-in-from-top-2">
            <svg className="w-3 h-3 text-white fill-current" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
            </svg>
            <span className="text-[9px] font-black text-white uppercase tracking-wider">{t('verified')}</span>
          </div>
        )}

        <div className="absolute top-14 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-2 py-1 rounded-full text-[9px] font-black text-blue-600 dark:text-blue-400 shadow-sm border border-white dark:border-slate-800 uppercase tracking-tighter">
          {provider.distance} km
        </div>
        
        {/* Favorite Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className={`absolute top-3 left-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-lg ${
            isFavorite 
              ? 'bg-pink-500 text-white border-pink-400' 
              : 'bg-white/70 dark:bg-slate-900/70 text-slate-400 border-white/20'
          } border hover:scale-110 active:scale-90`}
        >
          <svg 
            className={`w-4 h-4 transition-colors ${isFavorite ? 'fill-current' : 'fill-none'}`} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <div className={`absolute bottom-3 left-3 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-tighter border ${heroColors[provider.heroLevel]}`}>
          {provider.heroLevel} Hero
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 leading-tight flex items-center gap-1.5">
              {provider.name}
              {provider.isVerified && (
                <div className="relative group/verify">
                  <svg className="w-4 h-4 text-blue-500 fill-current" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover/verify:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 font-black tracking-widest uppercase">
                    {t('verified')} Neighbor
                  </div>
                </div>
              )}
            </h3>
            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">{provider.category}</span>
          </div>
          <div className="flex items-center bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-lg">
            <svg className="w-3.5 h-3.5 text-amber-500 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs font-black text-amber-700 dark:text-amber-400 ml-1">{provider.rating}</span>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-4 flex-1 font-medium">
          {provider.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700 mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{t('karma')}</span>
            <span className="text-sm font-black text-slate-700 dark:text-slate-200">{provider.karma.toLocaleString()}</span>
          </div>
          <button 
            onClick={() => onContact(provider)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-md shadow-blue-100 dark:shadow-none text-xs transform active:scale-95 uppercase tracking-tighter"
          >
            {t('contactProvider')}
          </button>
        </div>
      </div>
    </div>
  );
};
