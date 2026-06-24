import { Check, Compass, Wine, Flame } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F5F3EF] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30vw] h-[30vw] bg-gold-50/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] bg-[#FCFBF9]/60 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-xs font-sans">
                The Heritage of Ulcinj
              </div>
              <h2 className="serif-heading text-3xl sm:text-5xl text-stone-900 leading-tight">
                Crafting Culinary Legacy at the Historic <span className="serif-italic text-gold-500">Porto Milena</span>
              </h2>
            </div>

            <div className="w-16 h-[2px] bg-gold-400"></div>

            <div className="space-y-5 text-stone-600 font-sans leading-relaxed text-base">
              <p>
                Porto Milena has always held a mythical place in Montenegrin history. Named after Princess Milena, 
                this unique water channel in Ulcinj is famed for its traditional <span className="text-stone-900 font-semibold">"kalimeras"</span> 
                — majestic, ancient wooden fishing structures with giant suspended nets that float gracefully over the tides.
              </p>
              <p>
                It is this rich spirit of maritime patience and respect for nature that shapes **Plaza Porto Milena**. 
                We draw inspiration from the sea, the rich olive orchards of Valdanos, and the legendary salt flats of Ulcinj 
                to create a dining sanctuary that is both sophisticated and deeply authentic.
              </p>
              <p>
                Under the warm guidance of our hospitality team, we blend old-world Adriatic fishing traditions 
                with state-of-the-art steak aging techniques. Here, every plate is an editorial, every vintage 
                tells a story, and every smile is genuine.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold-500 shadow-sm border border-stone-200/50">
                  <Flame className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-stone-900 text-sm tracking-wide">Wood-Fired Perfection</h4>
                  <p className="font-sans text-xs text-stone-500 leading-relaxed">
                    Pizzas and dishes cooked in our traditional wood-fired oven for authentic Mediterranean flavour.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold-500 shadow-sm border border-stone-200/50">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-stone-900 text-sm tracking-wide">Wild-Caught Adriatic Catch</h4>
                  <p className="font-sans text-xs text-stone-500 leading-relaxed">
                    Freshly delivered sea bass, sea bream, and octopus sourced directly from local fishing boats daily.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold-500 shadow-sm border border-stone-200/50">
                  <Wine className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-stone-900 text-sm tracking-wide">Local Wine Selection</h4>
                  <p className="font-sans text-xs text-stone-500 leading-relaxed">
                    A curated cellar featuring ancient local grape varieties like Vranac and Krstač.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-gold-500 shadow-sm border border-stone-200/50">
                  <Check className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans font-bold text-stone-900 text-sm tracking-wide">Hand-Crafted Pasta</h4>
                  <p className="font-sans text-xs text-stone-500 leading-relaxed">
                    Fresh pasta and risotto made daily, from Spaghetti alla Puttanesca to creamy Saffron Risotto.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-8 z-10 relative">
                <div className="overflow-hidden rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-stone-200/40 aspect-[4/5]">
                  <img
                    src="/gallery/portomilena.restaurant_1714291192_3356040224860209960_3740342874.jpg"
                    alt="Elegant Dining Terrace overlooking historic coastal view"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-[#FCFBF9] p-6 rounded-sm shadow-xl border border-stone-200/60 z-20 max-w-[240px] hidden sm:block">
                  <p className="serif-heading text-3xl font-semibold text-gold-500 leading-none">4.6★</p>
                  <p className="font-sans font-bold text-stone-900 text-xs tracking-wider uppercase mt-2">Rated Excellence</p>
                  <p className="font-sans text-[10px] text-stone-500 mt-1 leading-relaxed">
                    Highly rated by gastronomy enthusiasts for unmatched ambiance and Mediterranean cuisine.
                  </p>
                </div>
              </div>

              <div className="col-span-4 self-end space-y-4">
                <div className="overflow-hidden rounded-md shadow-lg border border-stone-200/40 aspect-[3/4]">
                  <img
                    src="/gallery/portomilena.restaurant_1715343695_3364869262093456879_3740342874.jpg"
                    alt="Wild Caught Adriatic Seafood Seared Platter"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-md shadow-lg border border-stone-200/40 aspect-square">
                  <img
                    src="/gallery/portomilena.restaurant_1719420000_3399063827436189644_3740342874.jpg"
                    alt="Plaza Porto Milena elegant wine pairing"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
