
import React, { useState } from 'react';
import { Category, MenuItem } from '../types.ts';
import { MENU_ITEMS } from '../constants.ts';
import { Sparkles, Loader2 } from 'lucide-react';
import { getDishRecommendation } from '../services/geminiService.ts';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.APPETIZERS);
  const [preference, setPreference] = useState('');
  const [recommendation, setRecommendation] = useState<{ dishName: string; reason: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const categories = Object.values(Category);
  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!preference.trim()) return;
    setLoading(true);
    const result = await getDishRecommendation(preference);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <section id="menu" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Our Culinary Map</h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
        </div>

        {/* AI Recommendation Tool */}
        <div className="mb-20 bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl max-w-2xl mx-auto backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4 text-orange-500">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold uppercase tracking-wider text-sm">Sigdi Flavor Finder</span>
          </div>
          <p className="text-zinc-400 mb-6 italic">Not sure what to pick? Tell us what you like (e.g., "I love spicy chicken" or "Something light and vegetarian").</p>
          <form onSubmit={handleRecommend} className="flex gap-2">
            <input 
              type="text" 
              value={preference}
              onChange={(e) => setPreference(e.target.value)}
              placeholder="Your flavor profile..."
              className="flex-1 bg-zinc-950 border border-zinc-700 rounded-full px-6 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-orange-600 hover:bg-orange-700 disabled:bg-orange-800 text-white p-3 rounded-full transition-all flex items-center justify-center min-w-[50px]"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            </button>
          </form>

          {recommendation && (
            <div className="mt-6 p-4 bg-orange-600/10 border border-orange-500/20 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-500">
              <h4 className="text-orange-500 font-bold mb-1">Recommended: {recommendation.dishName}</h4>
              <p className="text-zinc-300 text-sm leading-relaxed">{recommendation.reason}</p>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat 
                ? 'bg-orange-600 text-white shadow-[0_0_20px_rgba(234,88,12,0.3)]' 
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-zinc-900/40 rounded-3xl overflow-hidden border border-zinc-800 hover:border-orange-600/30 transition-all duration-500 flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {item.isSignature && (
                  <div className="absolute top-4 right-4 bg-orange-600 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    Signature
                  </div>
                )}
                <div className="absolute bottom-4 left-4">
                   <div className="bg-zinc-950/80 backdrop-blur-md px-4 py-1 rounded-full border border-zinc-700">
                    <span className="text-orange-500 font-bold text-lg">₹{item.price}</span>
                   </div>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-serif font-bold text-white mb-2">{item.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
                  {item.description}
                </p>
                <button className="w-full py-3 rounded-xl border border-zinc-700 group-hover:border-orange-600 text-zinc-300 group-hover:text-white group-hover:bg-orange-600/10 transition-all font-medium uppercase text-xs tracking-widest">
                  Quick Add
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="text-orange-500 border-b border-orange-500 pb-1 font-medium hover:text-orange-400 transition-colors uppercase tracking-[0.2em] text-sm">
            Download Full PDF Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
