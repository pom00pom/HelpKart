
import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_PROVIDERS, CATEGORIES, APP_NAME, LANGUAGES } from './constants';
import { ServiceProvider, ServiceCategory } from './types';
import { ProviderCard } from './components/ProviderCard';
import { AIChatDrawer } from './components/AIChatDrawer';
import { translations } from './translations';

type View = 'Home' | 'Browse' | 'BecomeProvider';
type SubView = 'List' | 'Map';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('Home');
  const [currentSubView, setCurrentSubView] = useState<SubView>('List');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [contactingProvider, setContactingProvider] = useState<ServiceProvider | null>(null);
  
  // Theme & Language State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  // Favorites State
  const [favorites, setFavorites] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('favorites') || '[]');
  });

  // Effect to apply theme
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Effect to save language
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Effect to save favorites
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Translation Helper
  const t = (key: string) => {
    const langSet = translations[language] || translations['en'];
    return langSet[key] || translations['en'][key] || key;
  };

  const filteredProviders = useMemo(() => {
    return MOCK_PROVIDERS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col transition-colors duration-200">
      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setCurrentView('Home')}
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black shadow-lg shadow-blue-500/20">HK</div>
            <span className="text-xl font-black text-slate-900 dark:text-white hidden sm:inline tracking-tighter">{APP_NAME}</span>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-6">
            <button 
              onClick={() => setCurrentView('Browse')}
              className={`text-sm font-bold transition-colors ${currentView === 'Browse' ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400 hover:text-blue-600'}`}
            >
              {t('findHelp')}
            </button>
            
            <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-800 pl-4">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer hover:text-blue-600"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.nativeName}</option>
                ))}
              </select>

              <button 
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
              >
                {theme === 'light' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 3v1m0 18v1m9-9h1M4 9h1m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                )}
              </button>
            </div>

            <button 
              onClick={() => setCurrentView('BecomeProvider')}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95 uppercase tracking-tighter"
            >
              {t('listService')}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {currentView === 'Home' && (
          <div className="flex flex-col items-center">
            {/* Hero */}
            <section className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-16 sm:py-24 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50/50 dark:from-blue-900/10 to-transparent pointer-events-none" />
              <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-6 border border-blue-100 dark:border-blue-800">
                  <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                  Community-Led Marketplace
                </div>
                <h1 className="text-5xl sm:text-7xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter leading-[0.9]">
                  {t('heroTitle')} <br/><span className="text-blue-600 italic underline decoration-blue-200 underline-offset-8">{t('heroHighlight')}</span>
                </h1>
                <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-12 font-medium">
                  {t('heroSubtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => setCurrentView('Browse')}
                    className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20 active:scale-95"
                  >
                    {t('iNeedHelp')}
                  </button>
                  <button 
                    onClick={() => setCurrentView('BecomeProvider')}
                    className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 px-10 py-4 rounded-2xl font-black text-lg hover:border-slate-400 dark:hover:border-slate-500 transition-all active:scale-95"
                  >
                    {t('iWantToHelp')}
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Stats / Feedback */}
            <section className="py-12 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-center justify-center text-amber-500 font-black text-xl">🤝</div>
                    <div>
                        <div className="text-2xl font-black dark:text-white leading-none">5k+</div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Free Helps Given</div>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-500 font-black text-xl">🏆</div>
                    <div>
                        <div className="text-2xl font-black dark:text-white leading-none">1.2k</div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Heroes</div>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-500 font-black text-xl">🛡️</div>
                    <div>
                        <div className="text-2xl font-black dark:text-white leading-none">100%</div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Verified Neighborhoods</div>
                    </div>
                </div>
            </section>
          </div>
        )}

        {currentView === 'Browse' && (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="w-full md:w-64 space-y-8">
                <div>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">{t('popularCategories')}</h3>
                  <div className="space-y-1">
                    <button 
                      onClick={() => setSelectedCategory('All')}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${selectedCategory === 'All' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-900 border border-transparent'}`}
                    >
                      {t('allServices')}
                    </button>
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${selectedCategory === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-900 border border-transparent'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Safety Tips Sidebar Card */}
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">🛡️</span>
                        <h4 className="font-black text-amber-700 dark:text-amber-400 text-sm uppercase tracking-wider">{t('safetyTips')}</h4>
                    </div>
                    <p className="text-xs font-medium text-amber-600 dark:text-amber-500 leading-relaxed">
                        {t('safetyDescription')} Check provider ratings and karma before contacting.
                    </p>
                </div>

                <div className="bg-slate-900 dark:bg-slate-800 rounded-2xl p-6 text-white relative overflow-hidden group shadow-xl">
                  <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                  </div>
                  <h4 className="font-black text-xl mb-2 tracking-tighter">AI Matchmaker</h4>
                  <p className="text-slate-400 text-xs mb-6 font-medium leading-relaxed">Describe your problem and our AI will find the best neighbor for you instantly.</p>
                  <button 
                    onClick={() => setIsAiOpen(true)}
                    className="w-full py-3 bg-blue-600 text-white rounded-xl font-black text-sm hover:bg-blue-500 transition-all shadow-lg active:scale-95"
                  >
                    Start Matching ✨
                  </button>
                </div>
              </aside>

              {/* Grid Content */}
              <div className="flex-1">
                <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center">
                  <div className="relative flex-1 w-full">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </span>
                    <input 
                      type="text" 
                      placeholder={t('searchPlaceholder')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm shadow-sm dark:text-white font-medium"
                    />
                  </div>
                  
                  {/* Map/List Toggle */}
                  <div className="flex bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm self-stretch">
                      <button 
                        onClick={() => setCurrentSubView('List')}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentSubView === 'List' ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
                      >
                          {t('listView')}
                      </button>
                      <button 
                        onClick={() => setCurrentSubView('Map')}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${currentSubView === 'Map' ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
                      >
                          {t('mapView')}
                      </button>
                  </div>
                </div>

                {currentSubView === 'List' ? (
                    <>
                        {filteredProviders.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProviders.map(p => (
                            <ProviderCard 
                                key={p.id} 
                                provider={p} 
                                t={t}
                                isFavorite={favorites.includes(p.id)}
                                onToggleFavorite={() => toggleFavorite(p.id)}
                                onContact={(provider) => setContactingProvider(provider)}
                            />
                            ))}
                        </div>
                        ) : (
                        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
                            <div className="text-5xl mb-4">🛸</div>
                            <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tighter">{t('noNeighbors')}</h3>
                            <p className="text-sm text-slate-400 font-medium">Try broadening your search or category.</p>
                        </div>
                        )}
                    </>
                ) : (
                    <div className="h-[600px] bg-slate-200 dark:bg-slate-900 rounded-3xl overflow-hidden relative border border-slate-200 dark:border-slate-800 shadow-inner group">
                        {/* Simulated Map Background */}
                        <div className="absolute inset-0 opacity-40 dark:opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_#94a3b8_1px,_transparent_1px)] bg-[length:40px_40px]" />
                        
                        {/* Map Pins */}
                        {filteredProviders.map(p => (
                            <div 
                                key={p.id}
                                className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-125 transition-transform duration-200 group/pin"
                                style={{ 
                                    top: `${50 + (p.location.lat - 37.7749) * 1000}%`, 
                                    left: `${50 + (p.location.lng + 122.4194) * 1000}%` 
                                }}
                                onClick={() => setContactingProvider(p)}
                            >
                                <div className={`w-10 h-10 rounded-full border-4 ${favorites.includes(p.id) ? 'border-pink-500' : 'border-white dark:border-slate-800'} shadow-xl flex items-center justify-center overflow-hidden`}>
                                    <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white dark:bg-slate-800 px-2 py-1 rounded-md text-[9px] font-black shadow-lg opacity-0 group-hover/pin:opacity-100 transition-opacity border border-slate-100 dark:border-slate-700 flex items-center gap-1">
                                    {favorites.includes(p.id) && <span className="text-pink-500">❤️</span>}
                                    {p.name} • {p.karma} Karma
                                </div>
                            </div>
                        ))}

                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[10px] font-black uppercase tracking-widest shadow-xl">
                            Showing {filteredProviders.length} Neighbors in San Francisco
                        </div>
                    </div>
                )}
              </div>
            </div>
          </div>
        )}

        {currentView === 'BecomeProvider' && (
          <div className="max-w-3xl mx-auto px-4 py-16">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="bg-slate-900 dark:bg-slate-800 px-8 py-12 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_#ffffff_1px,_transparent_1px)] bg-[length:20px_20px]" />
                <h2 className="text-4xl font-black mb-3 tracking-tighter">{t('becomeHero')}</h2>
                <p className="text-slate-400 font-medium">{t('shareSkills')}</p>
              </div>
              <form className="p-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{t('fullName')}</label>
                    <input type="text" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{t('serviceCategory')}</label>
                    <select className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium">
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{t('tellUsSkills')}</label>
                  <textarea rows={4} className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"></textarea>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{t('email')}</label>
                    <input type="email" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{t('phone')}</label>
                    <input type="tel" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium" />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95 text-lg"
                >
                  {t('createProfile')} 🚀
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* AI Float Button */}
      <button 
        onClick={() => setIsAiOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all z-30 group"
      >
        <span className="text-2xl group-hover:rotate-12 transition-transform">✨</span>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 rounded-full border-2 border-white dark:border-slate-900" />
      </button>

      {/* AI Drawer */}
      <AIChatDrawer isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} language={language} t={t} />

      {/* Contact Modal */}
      {contactingProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity" onClick={() => setContactingProvider(null)} />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-sm rounded-[2.5rem] p-10 text-center animate-in fade-in zoom-in duration-300 shadow-2xl border border-slate-100 dark:border-slate-800">
            <div className="w-24 h-24 mx-auto mb-6 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl transform rotate-3">
              <img src={contactingProvider.imageUrl} alt={contactingProvider.name} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-1 tracking-tighter">{contactingProvider.name}</h2>
            <div className="flex items-center justify-center gap-2 mb-8">
                <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">{contactingProvider.category}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">{contactingProvider.karma} Karma</span>
            </div>
            
            <div className="space-y-4 mb-10">
              <a 
                href={`tel:${contactingProvider.phone}`}
                className="flex items-center justify-center gap-3 w-full py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                {t('callNeighbor')}
              </a>
              <a 
                href={`mailto:${contactingProvider.email}`}
                className="flex items-center justify-center gap-3 w-full py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-2xl font-black hover:border-slate-400 dark:hover:border-slate-600 transition-all active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {t('email')}
              </a>
            </div>

            <button 
              onClick={() => setContactingProvider(null)}
              className="text-slate-400 font-bold hover:text-slate-600 dark:hover:text-slate-200 transition-colors text-xs uppercase tracking-widest"
            >
              {t('cancel')}
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-500/20">HK</div>
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tighter">{APP_NAME}</span>
            </div>
            <p className="text-sm text-slate-400 font-medium leading-relaxed">The world's first global neighbor-to-neighbor free service marketplace. Built for humans, by humans.</p>
          </div>
          <div className="flex flex-col gap-3">
             <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Company</h4>
             <a href="#" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">Safety Center</a>
             <a href="#" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">Local Chapters</a>
             <a href="#" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">Success Stories</a>
          </div>
          <div className="flex flex-col items-center md:items-end gap-6">
              <div className="flex gap-4">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">FB</div>
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">TW</div>
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">IG</div>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">© 2024 HelpKart Global • Community First.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
