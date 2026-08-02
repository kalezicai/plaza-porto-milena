import { useState, useMemo } from 'react';
import { Star, MessageSquare, Search, PlusCircle, Sparkles, CheckCircle } from 'lucide-react';
import { googleReviews, Review, ratingStats } from '../data/reviews';
import { SeoHead, siteUrl, breadcrumbSchema } from '../hooks/useSeo';

export default function ReviewsPage() {
  const [reviewsList, setReviewsList] = useState<Review[]>(googleReviews);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRating, setSelectedRating] = useState<number | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState('');
  const [newType, setNewType] = useState<'Dine in' | 'Takeaway' | 'Delivery' | 'Event'>('Dine in');
  const [newCategory, setNewCategory] = useState<'food' | 'service' | 'atmosphere' | 'general'>('food');
  const [newTagsString, setNewTagsString] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  const stats = useMemo(() => {
    const total = reviewsList.length;
    if (total === 0) return { aggregate: 0, totalReviews: 0, distribution: {5:0,4:0,3:0,2:0,1:0} };
    const sum = reviewsList.reduce((a, c) => a + c.rating, 0);
    const aggregate = Number((sum / total).toFixed(1));
    return { aggregate, totalReviews: total, distribution: {5: reviewsList.filter(r => r.rating===5).length, 4: reviewsList.filter(r => r.rating===4).length, 3: reviewsList.filter(r => r.rating===3).length, 2: reviewsList.filter(r => r.rating===2).length, 1: reviewsList.filter(r => r.rating===1).length} };
  }, [reviewsList]);

  const filteredReviews = useMemo(() => reviewsList.filter(r => {
    const s = r.author.toLowerCase().includes(searchQuery.toLowerCase()) || r.text.toLowerCase().includes(searchQuery.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const c = selectedCategory === 'all' || r.highlightCategory === selectedCategory;
    const rt = selectedRating === 'all' || r.rating === selectedRating;
    return s && c && rt;
  }), [reviewsList, searchQuery, selectedCategory, selectedRating]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newText) return;
    const tagsArray = newTagsString ? newTagsString.split(',').map(s => s.trim()).filter(Boolean) : ['Verified Dining'];
    setReviewsList([{
      id: String(reviewsList.length + 1), author: newAuthor, avatar: newAuthor.substring(0,2).toUpperCase(),
      rating: newRating, time: 'Just now', type: newType, text: newText, highlightCategory: newCategory, tags: tagsArray
    }, ...reviewsList]);
    setFormSuccess(true);
    setTimeout(() => { setNewAuthor(''); setNewText(''); setNewTagsString(''); setFormSuccess(false); setShowForm(false); }, 2500);
  };

  return (
    <>
      <SeoHead
        title="Reviews | Plaza Porto Milena | Guest Testimonials Ulcinj"
        description="Read verified Google reviews of Plaza Porto Milena in Ulcinj, Montenegro. Rated 4.6\u2605 by guests. See why we are known for fresh seafood, hand-crafted pasta, and fine dining."
        keywords="restaurant reviews Ulcinj, Porto Milena reviews, best steak Ulcinj reviews, fine dining Montenegro reviews, guest testimonials Ulcinj, Google reviews Porto Milena"
        canonical={`${siteUrl}/reviews`}
        jsonLd={breadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Reviews', url: `${siteUrl}/reviews` },
        ])}
      />

      <section className="pt-32 pb-24 bg-[#FCFBF9] min-h-screen">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">Client Testimonials</div>
            <h1 className="serif-heading text-5xl sm:text-6xl text-stone-900">What Our <span className="serif-italic text-gold-500">Guests Say</span></h1>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">Verified Google reviews from guests who have dined at Plaza Porto Milena.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mb-12">
            <div className="md:col-span-4 bg-[#F5F3EF] p-8 rounded-lg border border-stone-200/60 flex flex-col justify-between items-center text-center">
              <div className="space-y-2">
                <h3 className="text-stone-500 text-sm font-bold font-sans uppercase tracking-widest">Google Rating</h3>
                <div className="serif-heading text-7xl font-bold text-stone-950">{stats.aggregate}</div>
                <div className="flex items-center justify-center gap-1 text-gold-500">
                  {[1,2,3,4,5].map(s => <Star key={s} className={`w-5 h-5 ${s <= Math.round(stats.aggregate) ? 'fill-gold-500 stroke-gold-500' : 'text-stone-300'}`} />)}
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-stone-200/60 w-full">
                <p className="text-stone-500 font-sans text-sm">Based on {stats.totalReviews} verified Google reviews</p>
                <button onClick={() => setShowForm(true)} className="mt-4 flex items-center justify-center gap-2 bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white w-full py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"><PlusCircle className="w-4 h-4" /> Write a Review</button>
              </div>
            </div>

            <div className="md:col-span-5 bg-[#F5F3EF] p-8 rounded-lg border border-stone-200/60 flex flex-col justify-between font-sans">
              <h4 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-4">Rating Breakdown</h4>
              <div className="space-y-3">
                {[5,4,3,2,1].map(rating => {
                  const count = stats.distribution[rating as keyof typeof stats.distribution] || 0;
                  const pct = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
                  return (
                    <div key={rating} className="flex items-center gap-3 text-sm">
                      <span className="w-3 text-stone-600 text-right font-bold">{rating}</span>
                      <Star className="w-3.5 h-3.5 fill-gold-500 stroke-gold-500 flex-shrink-0" />
                      <div className="flex-grow bg-stone-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-gold-500 h-full rounded-full transition-all duration-1000" style={{width: `${pct}%`}}></div>
                      </div>
                      <span className="w-6 text-stone-500 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-3 bg-gradient-to-br from-gold-50 to-gold-100/50 p-8 rounded-lg border border-gold-200/50 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-gold-500">{[...Array(5)].map((_,i) => <Star key={i} className="w-4 h-4 fill-gold-500" />)}</div>
                <p className="serif-italic text-stone-700 text-base leading-relaxed">"The quality of the food is top notch, and every detail shows how much care is taken of the guests."</p>
              </div>
              <div className="pt-4 border-t border-gold-200/50 flex justify-between items-center text-[12px] font-sans">
                <span className="font-bold text-stone-900 uppercase tracking-wider">Jovana Ruzic</span>
                <span className="text-stone-500">Verified Diner</span>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F3EF] p-4 rounded-lg border border-stone-200/50 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between font-sans">
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input type="text" placeholder="Search reviews..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-white pl-10 pr-3 py-2.5 rounded-sm text-sm focus:outline-none border border-stone-200 focus:border-gold-500" />
            </div>
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="bg-white border border-stone-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-gold-500">
                <option value="all">All Topics</option><option value="food">Food &amp; Culinary</option><option value="service">Service</option><option value="atmosphere">Ambiance</option>
              </select>
              <select value={selectedRating} onChange={(e) => setSelectedRating(e.target.value === 'all' ? 'all' : parseInt(e.target.value))} className="bg-white border border-stone-200 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-gold-500">
                <option value="all">All Ratings</option><option value="5">5 Star</option><option value="4">4 Star</option>
              </select>
            </div>
          </div>

          {filteredReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReviews.map(review => (
                <div key={review.id} className="bg-white p-6 rounded-md border border-stone-200/60 hover:border-gold-200/80 transition-all duration-500 flex flex-col justify-between space-y-4 group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-100 flex items-center justify-center text-gold-700 font-bold text-sm group-hover:bg-gold-500 group-hover:text-white transition-all">{review.avatar}</div>
                        <div><h4 className="font-sans font-bold text-stone-900 text-base">{review.author}</h4><span className="text-[12px] text-stone-400 font-sans block">{review.time} &bull; {review.type}</span></div>
                      </div>
                      <div className="flex text-gold-500 gap-0.5">
                        {[...Array(5)].map((_, i) => <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-gold-500' : 'text-stone-200'}`} />)}
                      </div>
                    </div>
                    <p className="text-stone-600 font-sans text-base leading-relaxed whitespace-pre-line">{review.text}</p>
                  </div>
                  <div className="pt-4 border-t border-stone-100 space-y-3">
                    {review.spend && <div className="text-[12px] font-sans text-stone-500">Avg Spend: <strong className="text-stone-700">{review.spend}</strong></div>}
                    <div className="flex flex-wrap gap-1.5">
                      {review.tags.map(tag => <span key={tag} className="bg-stone-100 text-stone-600 text-[11px] font-bold px-2 py-0.5 rounded-sm uppercase font-sans">{tag}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#F5F3EF] rounded-lg p-12 text-center max-w-md mx-auto border border-stone-200/50 space-y-4">
              <MessageSquare className="w-12 h-12 text-gold-500 mx-auto" />
              <h3 className="serif-heading text-2xl text-stone-900 font-semibold">No Matching Reviews</h3>
              <p className="text-stone-500 font-sans text-base">Try another keyword like "steak", "terrace" or "parking".</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedRating('all'); }} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-6 py-2 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer">Reset Filters</button>
            </div>
          )}
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-soft-fade">
          <div className="bg-[#FCFBF9] rounded-lg max-w-lg w-full p-8 shadow-2xl border border-stone-200/60 animate-fade-in-up relative">
              <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-800 text-3xl font-bold cursor-pointer">&times;</button>
            {formSuccess ? (
              <div className="text-center py-8 space-y-4 font-sans">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto"><CheckCircle className="w-8 h-8 animate-bounce" /></div>
                <h3 className="serif-heading text-3xl font-bold text-stone-900">Review Submitted</h3>
                <p className="text-stone-500 text-base">Thank you! Your feedback helps us maintain our premium standing.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5 font-sans">
                <h3 className="serif-heading text-3xl font-bold text-stone-900 flex items-center gap-2"><Sparkles className="w-5 h-5 text-gold-500 fill-gold-500" /> Write a Review</h3>
                <div className="space-y-1"><label className="text-[12px] font-bold text-stone-700 uppercase tracking-wider">Your Name</label><input type="text" required value={newAuthor} onChange={(e) => setNewAuthor(e.target.value)} placeholder="e.g. Elena Petrovi\u0107" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" /></div>
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-stone-700 uppercase tracking-wider block">Rating</label>
                  <div className="flex gap-1.5 text-gold-500">
                    {[1,2,3,4,5].map(s => <button key={s} type="button" onClick={() => setNewRating(s)} className="focus:outline-none transition-transform hover:scale-110 cursor-pointer"><Star className={`w-8 h-8 ${s <= newRating ? 'fill-gold-500' : 'text-stone-300'}`} /></button>)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1"><label className="text-[12px] font-bold text-stone-700 uppercase tracking-wider">Dining Type</label><select value={newType} onChange={(e) => setNewType(e.target.value as any)} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-3 py-2 text-sm"><option>Dine in</option><option>Takeaway</option><option>Private Event</option></select></div>
                  <div className="space-y-1"><label className="text-[12px] font-bold text-stone-700 uppercase tracking-wider">Category</label><select value={newCategory} onChange={(e) => setNewCategory(e.target.value as any)} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-3 py-2 text-sm"><option value="food">Food</option><option value="service">Service</option><option value="atmosphere">Ambiance</option><option value="general">General</option></select></div>
                </div>
                <div className="space-y-1"><label className="text-[12px] font-bold text-stone-700 uppercase tracking-wider">Your Experience</label><textarea required rows={4} value={newText} onChange={(e) => setNewText(e.target.value)} placeholder="Describe your meal, service, and experience..." className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" /></div>
                <div className="space-y-1"><label className="text-[12px] font-bold text-stone-700 uppercase tracking-wider">Tags (comma separated)</label><input type="text" value={newTagsString} onChange={(e) => setNewTagsString(e.target.value)} placeholder="e.g. Juicy Steak, Great Service" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2 text-sm focus:outline-none" /></div>
                <div className="pt-4 border-t border-stone-100 flex justify-end gap-3">
                  <button type="button" onClick={() => setShowForm(false)} className="border border-stone-300 px-5 py-2.5 rounded-sm text-sm font-bold tracking-wider uppercase transition-all cursor-pointer">Cancel</button>
                  <button type="submit" className="bg-stone-900 hover:bg-gold-500 text-white px-8 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer">Submit</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
