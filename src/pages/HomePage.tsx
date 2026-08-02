import { SeoHead, siteUrl, restaurantSchema, breadcrumbSchema } from '../hooks/useSeo';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBooking } from '../App';
import OptimizedImage from '../components/ui/OptimizedImage';
import { googleReviews, ratingStats } from '../data/reviews';
import { menuCategories } from '../data/menu';
import FaqSection from '../components/sections/FaqSection';

export default function HomePage() {
  const { openBooking } = useBooking();
  const featuredDishes = menuCategories.flatMap(c => c.items).filter(i => i.tags.includes('signature')).slice(0, 3);
  const topReviews = googleReviews.slice(0, 3);

  return (
    <>
      <SeoHead
        title="Plaza Porto Milena | Premium Fine Dining & Steakhouse | Ulcinj, Montenegro"
        description="Experience the finest fine dining in Ulcinj, Montenegro at Plaza Porto Milena. Hand-crafted pasta, fresh Adriatic seafood, wood-fired pizzas, and a breathtaking terrace near Velika Plaza. 4.6★ rated. Book your table today."
        canonical={siteUrl}
        jsonLd={`${restaurantSchema()}${breadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Fine Dining Ulcinj', url: siteUrl },
        ])}`}
      />

      <Hero onExploreMenu={() => {}} onBookTable={openBooking} />

      <About />

      {/* Featured Menu Section */}
      <section className="py-24 bg-[#FCFBF9] border-t border-stone-200/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">Signature Selections</div>
            <h2 className="serif-heading text-4xl sm:text-6xl text-stone-900">Guest <span className="serif-italic text-gold-500">Favorites</span></h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">Our most celebrated dishes, hand-picked by our guests and chefs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <div key={dish.id} className="bg-white rounded-md overflow-hidden border border-stone-200/60 hover:border-gold-300/60 shadow-sm hover:shadow-lg transition-all duration-500 group">
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <OptimizedImage src={dish.image} alt={dish.name} className="w-full h-full" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="serif-heading text-xl font-bold text-stone-900 group-hover:text-gold-600 transition-colors">{dish.name}</h3>
                    <span className="serif-heading text-xl font-semibold text-gold-600 whitespace-nowrap">&euro;{dish.price}</span>
                  </div>
                  <p className="text-stone-500 font-sans text-base leading-relaxed line-clamp-2">{dish.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu" className="inline-flex items-center gap-2 border border-stone-300 hover:border-gold-500 bg-white hover:bg-gold-50/50 text-stone-800 hover:text-gold-700 px-8 py-3.5 rounded-sm text-sm font-bold tracking-[0.15em] uppercase transition-all duration-500">
              View Full Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-24 bg-[#F5F3EF] border-t border-stone-200/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">Client Testimonials</div>
            <h2 className="serif-heading text-4xl sm:text-6xl text-stone-900">What Our <span className="serif-italic text-gold-500">Guests Say</span></h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">Rated {ratingStats.aggregate} &starf; by {ratingStats.totalReviews} verified guests on Google.</p>
          </div>

          <div className="flex items-center justify-center gap-6 mb-12">
            <div className="text-center">
              <div className="serif-heading text-6xl font-bold text-stone-950">{ratingStats.aggregate}</div>
              <div className="flex items-center justify-center gap-1 mt-2 text-gold-500">
                {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(ratingStats.aggregate) ? 'fill-gold-500' : 'text-stone-300'}`} />)}
              </div>
              <p className="text-sm text-stone-500 mt-1 font-sans">{ratingStats.totalReviews} reviews</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topReviews.map((review) => (
              <div key={review.id} className="bg-white p-6 rounded-md border border-stone-200/60 hover:border-gold-200/80 transition-all duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-100 flex items-center justify-center text-gold-700 font-bold text-sm">{review.avatar}</div>
                  <div>
                    <h4 className="font-sans font-bold text-stone-900 text-base">{review.author}</h4>
                    <div className="flex text-gold-500 gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-gold-500' : 'text-stone-200'}`} />)}
                    </div>
                  </div>
                </div>
                <p className="text-stone-600 font-sans text-base leading-relaxed line-clamp-4">{review.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/reviews" className="inline-flex items-center gap-2 bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-3.5 rounded-sm text-sm font-bold tracking-[0.15em] uppercase transition-all duration-500">
              Read All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6">
          <h2 className="serif-heading text-4xl sm:text-6xl font-bold text-gold-400">Ready for an Unforgettable Evening?</h2>
          <p className="text-stone-300 font-sans text-base sm:text-lg max-w-2xl mx-auto">
            Join us at Velika Plaza R-17, Ulcinj for the finest steak, freshest seafood, and warmest hospitality on the Montenegrin coast.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <button onClick={openBooking} className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-sm text-sm font-bold tracking-[0.15em] uppercase transition-all duration-500 cursor-pointer">
              Reserve Your Table
            </button>
            <a href="tel:+38269241144" className="border border-stone-500 hover:border-gold-500 text-stone-300 hover:text-white px-8 py-4 rounded-sm text-sm font-bold tracking-[0.15em] uppercase transition-all duration-500 text-center">
              Call +382 69 241 144
            </a>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
