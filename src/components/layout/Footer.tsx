import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send, Award, CheckCircle } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => setEmail(''), 3000);
  };

  return (
    <footer className="bg-[#FCFBF9] border-t border-stone-200/60 pt-20 pb-8 font-sans relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-200/60">
        <div className="lg:col-span-4 space-y-6">
          <Link to="/" className="space-y-2 inline-block">
            <span className="serif-heading text-3xl font-semibold tracking-wide text-stone-900">PLAZA PORTO MILENA</span>
            <div className="text-[12px] uppercase tracking-[0.25em] text-gold-500 font-bold">Fine Dining & Pasta Bar</div>
          </Link>
          <p className="text-stone-500 text-sm sm:text-base leading-relaxed max-w-sm">
            Experience the culinary soul of Ulcinj, Montenegro. Hand-crafted pasta, fresh Adriatic seafood, wood-fired pizzas, and impeccable coastal hospitality by the historic Porto Milena channel.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <div className="p-2 bg-[#F5F3EF] rounded-sm border border-stone-200 flex items-center justify-center text-gold-600">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-bold text-stone-800 uppercase tracking-wider leading-none">Recommended Gastronomy</span>
              <span className="text-[12px] text-stone-400">Ulcinj Travel Guide &ndash; 4.6 &starf; Rated</span>
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <a href="https://www.instagram.com/portomilena.restaurant/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#F5F3EF] border border-stone-200 flex items-center justify-center text-stone-600 hover:text-gold-500 hover:border-gold-400 transition-all duration-300" title="Follow on Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://www.facebook.com/portomilena.restaurant/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#F5F3EF] border border-stone-200 flex items-center justify-center text-stone-600 hover:text-gold-500 hover:border-gold-400 transition-all duration-300" title="Follow on Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest border-b border-stone-200 pb-2">Quick Links</h3>
          <div className="grid grid-cols-2 gap-3 text-sm sm:text-base">
            <Link to="/" className="text-stone-500 hover:text-gold-600 transition-colors">Home</Link>
            <Link to="/menu" className="text-stone-500 hover:text-gold-600 transition-colors">Our Menu</Link>
            <Link to="/reservations" className="text-stone-500 hover:text-gold-600 transition-colors">Reservations</Link>
            <Link to="/reviews" className="text-stone-500 hover:text-gold-600 transition-colors">Reviews</Link>
            <Link to="/private-dining" className="text-stone-500 hover:text-gold-600 transition-colors">Private Dining</Link>
            <Link to="/blog" className="text-stone-500 hover:text-gold-600 transition-colors">Blog</Link>
            <Link to="/contact" className="text-stone-500 hover:text-gold-600 transition-colors">Contact</Link>
          </div>
          <div className="space-y-4 text-sm sm:text-base text-stone-600 pt-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-4.5 h-4.5 text-gold-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-stone-850">Plaza Porto Milena</span>
                <span className="text-xs sm:text-sm text-stone-500">Velika Plaza R-17, Ulcinj 85360, Montenegro</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4.5 h-4.5 text-gold-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-stone-850">Direct Reservations</span>
                <a href="tel:+38269241144" className="text-xs sm:text-sm text-gold-600 hover:text-gold-700 font-semibold underline">+382 69 241 144</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4.5 h-4.5 text-gold-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-stone-850">Private Events &amp; Catering</span>
                <a href="mailto:info@portomilena.me" className="text-xs sm:text-sm text-stone-500 hover:text-stone-700">info@portomilena.me</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4.5 h-4.5 text-gold-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-stone-850">Hours of Operation</span>
                <span className="text-xs sm:text-sm text-stone-500">Open Daily: 8:00 AM &ndash; 1:00 AM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest border-b border-stone-200 pb-2">The Sommelier&rsquo;s Journal</h3>
          <p className="text-stone-500 text-sm leading-relaxed">
            Subscribe to receive exclusive invitations to our seasonal wine tasting dinners, secret chef recipes, and premium holiday events.
          </p>
          {subscribed ? (
            <div className="bg-gold-50 border border-gold-200/50 p-4 rounded-sm flex items-start gap-2.5 text-sm text-gold-800 animate-soft-fade">
              <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gold-900">Welcome to the Club!</strong>
                You are now subscribed. A complimentary welcome voucher will arrive shortly.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-stretch gap-2">
              <input type="email" required placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-grow bg-[#F5F3EF] border border-stone-200 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 placeholder-stone-450" />
              <button type="submit" className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-4 py-2 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center" title="Subscribe">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
          <div className="w-full h-28 rounded-md overflow-hidden border border-stone-200/60 shadow-sm relative group">
            <iframe title="Plaza Porto Milena Location Map in Ulcinj" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3013.9182377284705!2d19.259166699999998!3d41.9055556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134e1507f8b9cbdb%3A0xe7a56114400cb57e!2sPorto%20Milena%20Restaurant!5e0!3m2!1sen!2sme!4v1700000000000!5m2!1sen!2sme" className="w-full h-full border-none opacity-90 group-hover:opacity-100 transition-opacity duration-300" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-450 font-sans">
        <div>&copy; {new Date().getFullYear()} Plaza Porto Milena. All Rights Reserved. Fine Dining in Ulcinj, Montenegro.</div>
        <div className="flex items-center gap-6">
          <Link to="/blog" className="hover:text-stone-700 transition-colors">Blog</Link>
          <Link to="/contact" className="hover:text-stone-700 transition-colors">Contact</Link>
          <a href="https://www.google.com/maps/dir/?api=1&destination=Porto+Milena+Restaurant+Ulcinj" target="_blank" rel="noopener noreferrer" className="hover:text-stone-700 transition-colors underline">Get GPS Directions</a>
        </div>
      </div>
    </footer>
  );
}
