import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import NewsCard from './components/NewsCard';
import TickerTape from './components/TickerTape';
import { NewsCategory, NewsResponse } from './types';
import { fetchFinancialNews } from './services/geminiService';
import { Loader2, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>(NewsCategory.GLOBAL);
  const [newsData, setNewsData] = useState<Record<string, NewsResponse>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadNews = async (category: NewsCategory, forceRefresh = false) => {
    // If we already have data and aren't forcing a refresh, don't fetch
    if (newsData[category] && !forceRefresh) {
        return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchFinancialNews(category);
      setNewsData(prev => ({
        ...prev,
        [category]: data
      }));
    } catch (err) {
      setError("無法載入新聞，請檢查 API Key 或稍後再試。");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews(selectedCategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  const handleRefresh = () => {
      loadNews(selectedCategory, true);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
        />
      </div>

      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
        <TickerTape />
        
        {/* Mobile Header/Nav */}
        <div className="md:hidden">
            <div className="bg-slate-900 p-4 text-white flex items-center gap-2">
                 <h1 className="text-lg font-bold">FinSight</h1>
            </div>
            <Sidebar 
                selectedCategory={selectedCategory} 
                onSelectCategory={setSelectedCategory} 
                isMobile={true}
            />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
            <div className="max-w-4xl mx-auto pb-12">
                
                {/* Header Section */}
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">{selectedCategory}</h2>
                        <p className="text-slate-500">今日 AI 彙整財經報告</p>
                    </div>
                    <button 
                        onClick={handleRefresh}
                        disabled={loading}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 hover:text-blue-600 transition-colors disabled:opacity-50 shadow-sm text-sm font-medium"
                    >
                        {loading ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
                        {loading ? "分析中..." : "重新分析"}
                    </button>
                </div>

                {/* Content */}
                {loading && !newsData[selectedCategory] ? (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-400 animate-pulse">
                        <Loader2 size={48} className="animate-spin mb-4 text-blue-500" />
                        <p className="text-lg font-medium text-slate-600">AI 正在搜尋並閱讀最新財經新聞...</p>
                        <p className="text-sm">正在分析：{selectedCategory}</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-center">
                        <p>{error}</p>
                        <button onClick={handleRefresh} className="underline mt-2">重試</button>
                    </div>
                ) : (
                    newsData[selectedCategory] && (
                        <NewsCard 
                            data={newsData[selectedCategory]} 
                            category={selectedCategory}
                        />
                    )
                )}

                {!loading && !error && newsData[selectedCategory] && (
                    <div className="mt-8 text-center text-slate-400 text-sm">
                        <p>由 Google Gemini 2.5 Flash 提供即時新聞搜尋與分析技術</p>
                    </div>
                )}
            </div>
        </main>
      </div>
      
      {/* Styles for marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
            opacity: 0;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;