import { ArrowRight, Star, Clock, MapPin } from 'lucide-react';
import OptimizedImage from '../ui/OptimizedImage';

interface HeroProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export default function Hero({ onExploreMenu, onBookTable }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#FCFBF9]">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full animate-scale-up opacity-[0.92] brightness-[0.98]">
          <OptimizedImage src="/gallery/portomilena.restaurant_1722436397_3424367158169501963_3740342874.jpg" alt="Plaza Porto Milena Premium Terrace Dining" className="w-full h-full object-cover object-center" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FCFBF9]/95 via-[#FCFBF9]/80 to-transparent md:block hidden"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FCFBF9]/70 via-[#FCFBF9]/90 to-[#FCFBF9] md:hidden block"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FCFBF9]/40 to-[#FCFBF9] z-10"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 space-y-8 animate-fade-in-up text-left">
          <div className="inline-flex items-center gap-3 bg-gold-50 border border-gold-200/50 px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-ping"></span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700 font-sans">
              A Culinary Sanctuary in Ulcinj, Montenegro
            </span>
          </div>

          <h1 className="serif-heading text-5xl sm:text-7xl lg:text-8xl text-stone-900 leading-[1.08] tracking-tight">
            Where Coastal <br className="hidden sm:inline" />
            <span className="serif-italic text-gold-500">Heritage</span> Meets <br />
            Culinary Artistry
          </h1>

          <p className="text-stone-600 font-sans text-lg sm:text-xl max-w-2xl leading-relaxed">
            Nestled along the historic Porto Milena channel near the pristine shores of Velika Plaza. 
            Indulge in our hand-crafted pasta, fresh seafood, wood-fired pizzas, 
            and select local wines served in an atmosphere of timeless coastal elegance.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onBookTable}
              className="group flex items-center justify-center gap-3 bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-4 rounded-sm text-base font-bold tracking-[0.15em] uppercase transition-all duration-500 hover:shadow-[0_12px_30px_rgba(197,168,128,0.3)] cursor-pointer"
            >
              Reserve A Table
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={onExploreMenu}
              className="group flex items-center justify-center gap-2 border border-stone-300 hover:border-gold-500 bg-white/60 hover:bg-gold-50/50 text-stone-800 hover:text-gold-700 px-8 py-4 rounded-sm text-base font-bold tracking-[0.15em] uppercase transition-all duration-500 cursor-pointer"
            >
              Explore Our Menu
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-stone-200/60 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-gold-50 border border-gold-100 text-gold-600">
                <Star className="w-4 h-4 fill-gold-500 stroke-gold-500" />
              </div>
              <div>
                <div className="text-base font-bold text-stone-950 font-sans">4.6 / 5.0 Rating</div>
                <div className="text-sm text-stone-500 font-sans">9 Verified Reviews</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-gold-50 border border-gold-100 text-gold-600">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-base font-bold text-stone-950 font-sans">8:00 AM - 1:00 AM</div>
                <div className="text-sm text-stone-500 font-sans">Open Daily</div>
              </div>
            </div>

            <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
              <div className="p-2.5 rounded-full bg-gold-50 border border-gold-100 text-gold-600">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-base font-bold text-stone-950 font-sans">Velika Plaza R-17</div>
                <div className="text-sm text-stone-500 font-sans">Ulcinj, Montenegro</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 hidden lg:block animate-fade-in-down">
          <div className="bg-white/90 backdrop-blur-md p-6 rounded-lg shadow-[0_20px_50px_rgba(197,168,128,0.08)] border border-stone-200/50 space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-100/50 rounded-full blur-2xl group-hover:bg-gold-200/40 transition-colors duration-500"></div>
            
            <div className="aspect-[4/3] rounded-md overflow-hidden relative">
              <OptimizedImage
                src="/gallery/portomilena.restaurant_1689791862_3150524951533720722_3740342874.jpg"
                alt="Spaghetti alla Puttanesca speciality"
                className="w-full h-full"
              />
              <span className="absolute top-3 left-3 bg-stone-900 text-[#FCFBF9] text-[12px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-sm">
                Guest Favorite
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="serif-heading text-2xl text-stone-950 font-bold">Spaghetti alla Puttanesca</h3>
              <p className="text-sm text-stone-500 leading-relaxed font-sans">
                Spaghetti alla Puttanesca featuring cherry tomatoes, capers, fresh basil, and topped with an anchovy fillet.
              </p>
              <div className="flex items-center gap-1 text-gold-500 pt-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-gold-500" />)}
                <span className="text-[12px] font-bold text-stone-700 ml-1 font-sans">5/5 Jovana R.</span>
              </div>
            </div>
            
            <button
              onClick={onBookTable}
              className="w-full bg-gold-50 hover:bg-gold-500 hover:text-[#FCFBF9] text-gold-700 text-sm font-bold uppercase tracking-widest py-3 rounded-sm transition-all duration-500 border border-gold-200/50 hover:border-gold-500 cursor-pointer text-center"
            >
              Experience This Table
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer animate-bounce" onClick={onExploreMenu}>
        <span className="text-[11px] uppercase tracking-[0.25em] text-gold-600 font-bold font-sans">Discover More</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-gold-500 to-transparent"></div>
      </div>
    </section>
  );
}
