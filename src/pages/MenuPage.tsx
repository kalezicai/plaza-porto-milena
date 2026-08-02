import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, AlertCircle, Eye, CornerDownRight, Leaf, ArrowLeft } from 'lucide-react';
import { menuCategories, MenuItem } from '../data/menu';
import { SeoHead, siteUrl, breadcrumbSchema } from '../hooks/useSeo';
import { useBooking } from '../App';
import OptimizedImage from '../components/ui/OptimizedImage';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('starters');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiet, setSelectedDiet] = useState('all');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const { openBooking, setDish } = useBooking();

  const dietFilters = [
    { id: 'all', label: 'All' }, { id: 'signature', label: 'Signatures' },
    { id: 'chefs-choice', label: "Chef's Specials" }, { id: 'gluten-free', label: 'Gluten-Free' },
    { id: 'vegan', label: 'Vegan' }, { id: 'vegetarian', label: 'Vegetarian' }
  ];

  const filteredCategories = useMemo(() => menuCategories.map(cat => ({
    ...cat,
    items: cat.items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDiet = selectedDiet === 'all' || item.tags.includes(selectedDiet as any);
      return matchesSearch && matchesDiet;
    })
  })), [searchQuery, selectedDiet]);

  const currentCategoryData = useMemo(() => filteredCategories.find(cat => cat.id === activeCategory), [filteredCategories, activeCategory]);

  const getWinePairing = (dish: MenuItem) => {
    if (dish.id === 'grilled-salmon' || dish.id === 'seafood-linguine' || dish.id === 'tuna-tartare' || dish.id === 'octopus-salad') return 'Krsta\u010d Premium, Planta\u017ee';
    if (dish.tags.includes('vegetarian') && !dish.tags.includes('signature')) return 'Krsta\u010d Premium or chilled Ros\u00e9';
    if (dish.tags.includes('signature')) return 'Vranac Pro Corde, Planta\u017ee';
    return 'Dom P\u00e9rignon Vintage or local reserves';
  };

  return (
    <>
      <SeoHead
        title="Menu | Plaza Porto Milena | Fine Dining & Steakhouse Menu in Ulcinj"
        description="Explore the full menu at Plaza Porto Milena in Ulcinj, Montenegro. Hand-crafted pasta, fresh Adriatic seafood, wood-fired pizzas, and local Montenegrin wines. View all dishes and dietary info."
        keywords="restaurant menu Ulcinj, steak menu Montenegro, seafood menu Ulcinj, fine dining menu Ulcinj, Porto Milena menu prices, best steak in Ulcinj menu, vegan options Ulcinj, wine list Montenegro"
        canonical={`${siteUrl}/menu`}
        jsonLd={breadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Menu', url: `${siteUrl}/menu` },
        ])}
      />

      <section className="pt-32 pb-24 bg-[#FCFBF9] min-h-screen">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">Gastronomic Masterpieces</div>
            <h1 className="serif-heading text-5xl sm:text-6xl text-stone-900">Explore Our <span className="serif-italic text-gold-500">Fine Menu</span></h1>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">Every dish at Plaza Porto Milena is meticulously assembled by our culinary experts, blending regional Montenegrin techniques with premium international ingredients.</p>
          </div>

          <div className="bg-[#F5F3EF] p-6 rounded-lg border border-stone-200/50 mb-12 space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input type="text" placeholder="Search dishes, ingredients, wines..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-white pl-11 pr-4 py-3 rounded-sm text-base font-sans border border-stone-200 focus:outline-none focus:border-gold-400 transition-all placeholder-stone-400" />
              </div>
              <div className="text-stone-500 text-sm font-medium font-sans tracking-wide">
                Showing <span className="text-stone-950 font-bold">{currentCategoryData?.items.length || 0}</span> dishes
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-200/50">
              {dietFilters.map(diet => (
                <button key={diet.id} onClick={() => setSelectedDiet(diet.id)} className={`px-4 py-2 rounded-sm text-sm font-semibold tracking-wider font-sans transition-all duration-300 cursor-pointer ${selectedDiet === diet.id ? 'bg-stone-900 text-[#FCFBF9]' : 'bg-white hover:bg-gold-50/50 text-stone-700 border border-stone-200'}`}>
                  {diet.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-start md:justify-center overflow-x-auto pb-4 border-b border-stone-200/60 gap-8 md:gap-12 scrollbar-none mb-12">
            {menuCategories.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className="flex-shrink-0 text-left relative py-3 group cursor-pointer">
                <div className={`serif-heading text-xl sm:text-2xl transition-colors duration-300 ${activeCategory === cat.id ? 'text-stone-950 font-semibold' : 'text-stone-400 group-hover:text-stone-700'}`}>{cat.title}</div>
                <div className={`text-[12px] uppercase tracking-widest font-sans mt-1 transition-colors duration-300 ${activeCategory === cat.id ? 'text-gold-500 font-bold' : 'text-stone-400 group-hover:text-stone-600'}`}>{cat.subtitle.split(',')[0]}</div>
                {activeCategory === cat.id && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-500"></div>}
              </button>
            ))}
          </div>

          {currentCategoryData && currentCategoryData.items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentCategoryData.items.map(item => (
                <div key={item.id} onClick={() => setSelectedDish(item)} className="bg-white rounded-md overflow-hidden border border-stone-200/60 hover:border-gold-300/60 shadow-sm hover:shadow-lg transition-all duration-500 flex flex-col group cursor-pointer">
                  <div className="aspect-[4/3] overflow-hidden relative bg-stone-100">
                    <OptimizedImage src={item.image} alt={item.name} className="w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-4">
                      <span className="flex items-center gap-2 bg-white/90 backdrop-blur-sm text-stone-900 px-4 py-2 rounded-sm text-sm font-bold tracking-widest uppercase"><Eye className="w-3.5 h-3.5" /> View Details</span>
                    </div>
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                      {item.tags.includes('signature') && <span className="bg-gold-500 text-white text-[11px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-sm flex items-center gap-1"><Sparkles className="w-2.5 h-2.5 fill-white" /> Signature</span>}
                      {item.tags.includes('chefs-choice') && <span className="bg-stone-900 text-white text-[11px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-sm">Chef's Choice</span>}
                      {item.tags.includes('vegan') && <span className="bg-emerald-600 text-white text-[11px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-sm flex items-center gap-1"><Leaf className="w-2.5 h-2.5" /> Vegan</span>}
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="serif-heading text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-gold-600 transition-colors">{item.name}</h3>
                        <span className="serif-heading text-xl font-semibold text-gold-600 whitespace-nowrap">&euro;{item.price}</span>
                      </div>
                      <p className="text-stone-500 font-sans text-base leading-relaxed line-clamp-3">{item.description}</p>
                    </div>
                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-sans font-semibold tracking-wider uppercase text-stone-400">
                      <span className="flex items-center gap-1 text-gold-600"><CornerDownRight className="w-3.5 h-3.5" /> Wine Pairing</span>
                      <span className="text-stone-800">{item.id === 'grilled-salmon' || item.id === 'seafood-linguine' ? 'Krsta\u010d White' : 'Vranac Reserve'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#F5F3EF] rounded-lg p-12 text-center max-w-md mx-auto border border-stone-200/50 space-y-4">
              <AlertCircle className="w-12 h-12 text-gold-500 mx-auto" />
              <h3 className="serif-heading text-2xl text-stone-900 font-semibold">No Dishes Found</h3>
              <p className="text-stone-500 font-sans text-base leading-relaxed">Try a different keyword or dietary filter.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedDiet('all'); }} className="bg-stone-900 hover:bg-gold-500 text-white px-6 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer">Reset Filters</button>
            </div>
          )}

          <div className="mt-16 bg-[#F5F3EF] rounded-lg p-6 border border-stone-200/40 text-center max-w-4xl mx-auto">
            <p className="font-sans text-sm text-stone-500 leading-relaxed">
              <strong className="text-stone-800 uppercase tracking-wider text-[12px]">Dietary &amp; Allergen Notice:</strong> Plaza Porto Milena is highly committed to guest safety. If you have severe allergies, please notify your server upon arrival or specify it in your online reservation.
            </p>
          </div>
        </div>
      </section>

      {selectedDish && (
        <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-soft-fade">
          <div className="bg-[#FCFBF9] rounded-lg max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200/60 animate-fade-in-up relative max-h-[90vh] flex flex-col">
            <button onClick={() => setSelectedDish(null)} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#FCFBF9]/90 hover:bg-stone-900 text-stone-800 hover:text-white flex items-center justify-center shadow-md border border-stone-200 transition-all cursor-pointer">&times;</button>
            <div className="overflow-y-auto flex-grow">
              <div className="aspect-[21/9] relative bg-stone-100">
                <OptimizedImage src={selectedDish.image} alt={selectedDish.name} className="w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-[#FCFBF9]">
                  <div className="flex gap-2 mb-2">
                    {selectedDish.tags.map(tag => <span key={tag} className="bg-gold-500/90 text-white text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-sm">{tag.replace('-', ' ')}</span>)}
                  </div>
                  <h3 className="serif-heading text-3xl sm:text-4xl font-bold">{selectedDish.name}</h3>
                </div>
              </div>
              <div className="p-6 sm:p-8 space-y-6 font-sans">
                <div className="space-y-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-stone-400">The Dish Concept</h4>
                  <p className="text-stone-600 text-base sm:text-lg leading-relaxed">{selectedDish.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-stone-200/60">
                  <div><span className="text-stone-400 text-[12px] font-bold uppercase tracking-widest block">Price</span><span className="serif-heading text-3xl font-bold text-gold-600">&euro;{selectedDish.price}</span></div>
                  <div><span className="text-stone-400 text-[12px] font-bold uppercase tracking-widest block">Highlight</span><span className="text-stone-800 text-base font-bold mt-1 block">{selectedDish.tags.includes('signature') ? 'Voted Guest Favorite' : 'Premium Seasonal Sourcing'}</span></div>
                </div>
                <div className="bg-gold-50 border border-gold-200/50 p-4 rounded-sm space-y-2">
                  <div className="flex items-center gap-2 text-gold-700"><Sparkles className="w-4 h-4 text-gold-500 fill-gold-500" /><h4 className="text-sm font-bold uppercase tracking-widest">Sommelier Wine Pairing</h4></div>
                  <p className="text-stone-600 text-sm leading-relaxed">Our chief sommelier recommends pairing with <strong className="text-gold-800">{getWinePairing(selectedDish)}</strong>.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-stone-400">Chef's Note</h4>
                  <p className="text-stone-500 text-sm italic">"Every element on this plate plays a structural role. From organic herbs sourced from local Ulcinj mountain ranges to the exact temperature of our dry-age vault, we ensure each guest undergoes a memorable culinary flight."</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6 bg-stone-50 border-t border-stone-200/60 flex flex-col sm:flex-row gap-3">
              <button onClick={() => { setDish(selectedDish.name); openBooking(); setSelectedDish(null); }} className="flex-grow bg-stone-900 hover:bg-gold-500 text-white py-3 px-6 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer">Book Table For This Dish</button>
              <button onClick={() => setSelectedDish(null)} className="bg-stone-200 hover:bg-stone-300 text-stone-800 py-3 px-6 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
