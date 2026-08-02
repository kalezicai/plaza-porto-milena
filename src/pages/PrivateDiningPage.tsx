import { Users, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import { SeoHead, siteUrl, breadcrumbSchema } from '../hooks/useSeo';
import { useBooking } from '../App';
import OptimizedImage from '../components/ui/OptimizedImage';

export default function PrivateDiningPage() {
  const { openBooking } = useBooking();

  const experiences = [
    {
      title: 'The Private Dining Salon',
      subtitle: 'Exclusive, intimate gatherings',
      description: 'Our soundproof Private Dining Salon hosts up to 35 guests. Styled with soft travertine arches, custom velvet chairs, and adjustable lighting, it offers a secure sanctuary for confidential business summits, private family birthdays, or VIP banquets.',
      capacity: 'Up to 35 Guests',
      features: ['Personal Sommelier', 'Soundproofing', 'Multi-Course Menus']
    },
    {
      title: 'Romantic Proposals & Anniversaries',
      subtitle: 'Memories crafted in gold',
      description: 'For milestone moments, we curate an unforgettable candlelit terrace setting. Complemented by the gentle sea breeze of Velika Plaza and the Porto Milena channel, your evening pairs vintage champagne with customized flower arrangements.',
      capacity: '2 Guests',
      features: ['Terrace Edge Table', 'Champagne Toast', 'Custom Florals']
    },
    {
      title: 'Corporate & Business Events',
      subtitle: 'Professional and discreet',
      description: 'Host board meetings, client dinners, and team celebrations in an atmosphere of refined professionalism. Our dedicated staff ensures seamless service, while our AV-equipped salon accommodates presentations and speeches.',
      capacity: 'Up to 35 Guests',
      features: ['AV Equipment', 'Dedicated Staff', 'Custom Catering']
    }
  ];

  return (
    <>
      <SeoHead
        title="Private Dining in Ulcinj | Plaza Porto Milena | Events & Celebrations"
        description="Host your private event at Plaza Porto Milena in Ulcinj. Private Dining Salon for 35 guests, romantic proposal packages, corporate dinners, and celebrations. No venue hire fee. Book online."
        keywords="private dining Ulcinj, private dining room Ulcinj, event venue Ulcinj, corporate dinner Montenegro, birthday party Ulcinj, romantic proposal Ulcinj, wedding reception Ulcinj, business dinner Velika Plaza, private events Montenegro"
        canonical={`${siteUrl}/private-dining`}
        jsonLd={breadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Private Dining', url: `${siteUrl}/private-dining` },
        ])}
      />

      <section className="pt-32 pb-24 bg-[#F5F3EF] min-h-screen">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">Exclusive Ambiance</div>
            <h1 className="serif-heading text-5xl sm:text-6xl text-stone-900">Private Dining &amp; <span className="serif-italic text-gold-500">Special Events</span></h1>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">From corporate dinners to intimate proposals, we design tailored gastronomic experiences for your special occasion in Ulcinj.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-20">
            <div className="lg:col-span-6 relative">
              <div className="overflow-hidden rounded-md shadow-2xl border border-stone-200/50 aspect-[4/3] relative group">
                <OptimizedImage src="/gallery/portomilena.restaurant_1719669945_3401160478096478939_3740342874.jpg" alt="Private Dining Room at Plaza Porto Milena Ulcinj" className="w-full h-full" />
                <div className="absolute inset-0 bg-stone-950/25"></div>
                <div className="absolute top-4 left-4 bg-stone-900 text-[#FCFBF9] text-[12px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-sm shadow-md">Private Dining Available</div>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-[#FCFBF9] p-4 rounded-sm border border-stone-200/50 text-center">
                  <Users className="w-5 h-5 text-gold-500 mx-auto mb-1.5" />
                  <span className="block text-stone-800 font-bold text-sm uppercase font-sans">35 Pax</span>
                  <span className="text-[11px] text-stone-400 font-sans">Max Capacity</span>
                </div>
                <div className="bg-[#FCFBF9] p-4 rounded-sm border border-stone-200/50 text-center">
                  <ShieldCheck className="w-5 h-5 text-gold-500 mx-auto mb-1.5" />
                  <span className="block text-stone-800 font-bold text-sm uppercase font-sans">100% VIP</span>
                  <span className="text-[11px] text-stone-400 font-sans">Total Discretion</span>
                </div>
                <div className="bg-[#FCFBF9] p-4 rounded-sm border border-stone-200/50 text-center">
                  <MapPin className="w-5 h-5 text-gold-500 mx-auto mb-1.5" />
                  <span className="block text-stone-800 font-bold text-sm uppercase font-sans">R-17</span>
                  <span className="text-[11px] text-stone-400 font-sans">Velika Plaza</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-6">
                <div className="bg-[#FCFBF9] p-6 sm:p-8 rounded-lg border border-stone-200/60 shadow-sm space-y-4">
                  <div className="space-y-1"><span className="text-gold-500 text-[12px] font-bold uppercase tracking-widest font-sans">Plan Your Event</span><h3 className="serif-heading text-2xl sm:text-3xl font-bold text-stone-900">Tailored Experiences</h3></div>
                  <p className="text-stone-600 font-sans text-base leading-relaxed">
                    Every event at Plaza Porto Milena begins with a conversation. Our events team works closely with you to understand your vision, dietary requirements, and budget. From custom multi-course tasting menus to curated wine pairings featuring Montenegrin Vranac and international labels, every detail is personalized.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['Custom Menus', 'Sommelier Service', 'Floral Design', 'AV Ready', 'Free Parking', 'Wi-Fi'].map(f => (
                      <span key={f} className="bg-gold-50 text-gold-700 text-[11px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wide border border-gold-200/30">{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 mb-16">
            <h2 className="serif-heading text-4xl text-center text-stone-900">Event <span className="serif-italic text-gold-500">Packages</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {experiences.map((exp, idx) => (
                <div key={idx} className="bg-[#FCFBF9] p-6 sm:p-8 rounded-lg border border-stone-200/60 shadow-sm space-y-4">
                  <div className="space-y-1"><span className="text-gold-500 text-[12px] font-bold uppercase tracking-widest font-sans">{exp.subtitle}</span><h3 className="serif-heading text-2xl font-bold text-stone-900">{exp.title}</h3></div>
                  <p className="text-stone-600 font-sans text-base leading-relaxed">{exp.description}</p>
                  <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <span className="font-sans font-bold text-stone-800">Capacity: <span className="text-gold-600">{exp.capacity}</span></span>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.features.map((f, i) => <span key={i} className="bg-gold-50 text-gold-700 text-[11px] font-bold px-2 py-0.5 rounded-sm uppercase border border-gold-200/30">{f}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-stone-900 rounded-lg p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
              <h2 className="serif-heading text-4xl sm:text-5xl font-bold text-gold-400">Ready to Plan Your Event?</h2>
              <p className="text-stone-300 font-sans text-base leading-relaxed">No venue hire fee. Menu pricing from &euro;50+ per guest. Custom wine pairing packages available.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <button onClick={openBooking} className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-sm text-sm font-bold tracking-[0.15em] uppercase transition-all duration-500 cursor-pointer flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" /> Inquire About Private Dining
                </button>
                <a href="tel:+38269241144" className="border border-stone-500 hover:border-gold-500 text-stone-300 hover:text-white px-8 py-4 rounded-sm text-sm font-bold tracking-[0.15em] uppercase transition-all duration-500 text-center">Call +382 69 241 144</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
