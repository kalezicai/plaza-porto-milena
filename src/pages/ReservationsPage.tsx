import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Users, Shield, Sparkles, CheckCircle2, Ticket, Printer, Map, Coffee } from 'lucide-react';
import { SeoHead, siteUrl, breadcrumbSchema } from '../hooks/useSeo';
import { useBooking } from '../App';

export default function ReservationsPage() {
  const { preSelectedDish, setDish } = useBooking();
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [location, setLocation] = useState<'terrace' | 'private-room' | 'indoor'>('terrace');
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [isVipPackage, setIsVipPackage] = useState(false);
  const [occasion, setOccasion] = useState('none');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (preSelectedDish) {
      setSpecialNotes(prev => {
        const dishNote = `Special Interest: Table reserved specifically to savor the legendary "${preSelectedDish}".`;
        return prev.includes(preSelectedDish) ? prev : prev ? `${prev}\n\n${dishNote}` : dishNote;
      });
    }
  }, [preSelectedDish]);

  useEffect(() => {
    const d = new Date(); d.setDate(d.getDate() + 1);
    setDate(d.toISOString().split('T')[0]);
  }, []);

  const tables = [
    { id: 1, name: 'Adriatic Sunset View', capacity: 2, status: 'available', location: 'terrace' as const },
    { id: 2, name: 'Terrace Edge', capacity: 2, status: 'reserved', location: 'terrace' as const },
    { id: 3, name: 'Olive Garden Alcove', capacity: 4, status: 'available', location: 'terrace' as const },
    { id: 4, name: 'Historic Channel Vista', capacity: 4, status: 'available', location: 'terrace' as const },
    { id: 5, name: 'Royal Balcony', capacity: 6, status: 'available', location: 'terrace' as const },
    { id: 6, name: 'Private Salon Cozy', capacity: 2, status: 'available', location: 'private-room' as const },
    { id: 7, name: 'Imperial Banquet Board', capacity: 10, status: 'available', location: 'private-room' as const },
    { id: 8, name: 'Sommelier Hearthside', capacity: 4, status: 'reserved', location: 'indoor' as const },
    { id: 9, name: 'Piano & Candlelight', capacity: 2, status: 'available', location: 'indoor' as const }
  ];
  const filteredTables = tables.filter(t => t.location === location);

  const timeSlots = ['08:00','09:30','11:00','12:30','14:00','15:30','17:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00','23:00'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setBookingRef(`PM-${Math.floor(1000 + Math.random() * 9000)}-UL`);
      setIsSubmitting(false);
      setStep(4);
      setDish('');
    }, 1800);
  };

  return (
    <>
      <SeoHead
        title="Reservations | Plaza Porto Milena | Book Your Table in Ulcinj"
        description="Reserve your table at Plaza Porto Milena in Ulcinj, Montenegro. Choose your preferred date, time, and seating \u2014 Grand Terrace, Private Salon, or Elegant Indoor. Book online or call +382 69 241 144."
        keywords="restaurant reservations Ulcinj, book table Ulcinj, fine dining reservation Montenegro, Porto Milena booking, private dining reservation Ulcinj, romantic dinner reservation Ulcinj, book restaurant Velika Plaza"
        canonical={`${siteUrl}/reservations`}
        jsonLd={breadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Reservations', url: `${siteUrl}/reservations` },
        ])}
      />

      <section className="pt-32 pb-24 bg-[#F5F3EF] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">Securing Your Experience</div>
            <h1 className="serif-heading text-4xl sm:text-6xl text-stone-900">Table <span className="serif-italic text-gold-500">Reservations</span></h1>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">Reserve your table overlooking the majestic Porto Milena channel in Ulcinj.</p>
          </div>

          <div className="bg-[#FCFBF9] rounded-lg border border-stone-200/50 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
            <div className="lg:col-span-4 bg-stone-900 p-8 sm:p-10 text-white flex flex-col justify-between space-y-8 relative">
              <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="space-y-8 relative z-10">
                 <div className="space-y-2"><h3 className="serif-heading text-2xl font-bold text-gold-400">Plaza Porto Milena</h3><p className="text-stone-400 text-sm font-sans uppercase tracking-widest">Ulcinj, Montenegro</p></div>
                <div className="space-y-6 font-sans">
                  {[
                    { n: 1, label: 'Parameters', desc: 'Date, time & party size' },
                    { n: 2, label: 'Atmosphere', desc: 'Choose your table' },
                    { n: 3, label: 'Guest Details', desc: 'Special requests & VIP' }
                  ].map(s => (
                    <div key={s.n} className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${step === s.n ? 'bg-gold-500 text-white shadow-lg' : step > s.n ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-stone-400'}`}>{s.n}</div>
                       <div><h4 className={`text-sm font-bold uppercase tracking-wider ${step === s.n ? 'text-white' : 'text-stone-400'}`}>{s.label}</h4><p className="text-[10px] text-stone-500">{s.desc}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4 relative z-10 pt-6 border-t border-stone-800 font-sans text-sm">
                <div className="flex items-start gap-3"><Shield className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" /><p className="text-stone-400 leading-relaxed"><strong className="text-white">Smart Elegant Dress Code:</strong> Smart casual or elegant attire requested.</p></div>
                <div className="flex items-start gap-3"><Clock className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" /><p className="text-stone-400 leading-relaxed"><strong className="text-white">Grace Period:</strong> Tables held for 20 minutes past booking time.</p></div>
              </div>
            </div>

            <div className="lg:col-span-8 p-8 sm:p-10 flex flex-col justify-between">
              {step === 1 && (
                <div className="space-y-6 animate-fade-in-up">
                   <div className="space-y-2"><h3 className="serif-heading text-2xl font-bold text-stone-900">Select Date &amp; Party Size</h3><p className="text-stone-500 text-sm font-sans">Let us find the perfect setting for your dining party.</p></div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2"><CalendarIcon className="w-4 h-4 text-gold-500" /> Date</label>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2"><Users className="w-4 h-4 text-gold-500" /> Guests</label>
                      <select value={guests} onChange={(e) => setGuests(parseInt(e.target.value))} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500">
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n===1?'Guest':'Guests'}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-3 font-sans">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2"><Clock className="w-4 h-4 text-gold-500" /> Time</label>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {timeSlots.map(slot => <button key={slot} onClick={() => setTime(slot)} className={`py-2 rounded-sm text-sm font-semibold tracking-wider border transition-all duration-300 cursor-pointer ${time === slot ? 'bg-gold-500 text-white border-gold-500' : 'bg-white hover:bg-gold-50/50 text-stone-700 border-stone-200'}`}>{slot}</button>)}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-stone-100 flex justify-end">
                    <button onClick={() => setStep(2)} disabled={!date} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-3 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-500 disabled:opacity-50 cursor-pointer">Select Ambiance &amp; Table</button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-fade-in-up">
                   <div className="space-y-2"><h3 className="serif-heading text-2xl font-bold text-stone-900">Choose Table Ambiance</h3><p className="text-stone-500 text-sm font-sans">Select a dining space and pick your table from our interactive grid.</p></div>
                  <div className="grid grid-cols-3 gap-3 font-sans">
                    {[
                      { id: 'terrace' as const, icon: Map, label: 'Grand Terrace', desc: 'Channel views' },
                      { id: 'private-room' as const, icon: Sparkles, label: 'Private Salon', desc: 'Exclusive & quiet' },
                      { id: 'indoor' as const, icon: Coffee, label: 'Elegant Indoor', desc: 'Candlelit warmth' }
                    ].map(z => (
                      <button key={z.id} onClick={() => { setLocation(z.id); setSelectedTable(null); }} className={`p-4 rounded-sm border text-left transition-all duration-500 cursor-pointer ${location === z.id ? 'bg-gold-50 border-gold-400 ring-1 ring-gold-400' : 'bg-white border-stone-200 hover:bg-stone-50'}`}>
                        <div className="text-sm font-bold uppercase tracking-wider flex items-center gap-1.5"><z.icon className="w-3.5 h-3.5" /> {z.label}</div>
                        <div className="text-[12px] text-stone-500 mt-1">{z.desc}</div>
                      </button>
                    ))}
                  </div>
                  <div className="space-y-3 font-sans">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Interactive Table Layout</label>
                    <div className="bg-[#F5F3EF] p-6 rounded-sm border border-stone-200/50 grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {filteredTables.map(t => {
                        const isSelected = selectedTable === t.id;
                        const isReserved = t.status === 'reserved';
                        return (
                          <button key={t.id} disabled={isReserved} onClick={() => setSelectedTable(t.id)} className={`p-4 rounded-md border text-center transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${isReserved ? 'bg-stone-200/60 text-stone-400 cursor-not-allowed' : isSelected ? 'bg-stone-900 text-[#FCFBF9] scale-[1.03]' : 'bg-white hover:bg-gold-50/40 text-stone-800'}`}>
                            <div className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center text-xs font-bold">T{t.id}</div>
                            <div><div className="text-xs font-bold">{t.name}</div><div className="text-[11px] text-stone-500">Up to {t.capacity} guests</div></div>
                            <span className={`text-[10px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-sm ${isReserved ? 'bg-stone-300' : isSelected ? 'bg-gold-500' : 'bg-emerald-100 text-emerald-800'}`}>{isReserved ? 'Reserved' : isSelected ? 'Selected' : 'Available'}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-stone-100 flex justify-between">
                    <button onClick={() => setStep(1)} className="border border-stone-300 hover:border-stone-500 px-6 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all cursor-pointer">Back</button>
                    <button onClick={() => setStep(3)} disabled={selectedTable === null} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-500 disabled:opacity-50 cursor-pointer">Enter Guest Details</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up">
                   <div className="space-y-2"><h3 className="serif-heading text-2xl font-bold text-stone-900">Guest Contact &amp; Details</h3><p className="text-stone-500 text-sm font-sans">Configure optional luxury enhancements.</p></div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                    <div className="space-y-1.5"><label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Name *</label><input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Jovana Ruzic" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" /></div>
                    <div className="space-y-1.5"><label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Email *</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jovana@example.com" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" /></div>
                    <div className="space-y-1.5"><label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Phone *</label><input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+382 69 241 144" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" /></div>
                    <div className="space-y-1.5"><label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Occasion</label>
                      <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500">
                        <option value="none">Casual Dining</option><option value="birthday">Birthday</option><option value="anniversary">Anniversary</option><option value="business">Business Dinner</option><option value="proposal">Romantic Proposal</option>
                      </select>
                    </div>
                  </div>
                    <div className="space-y-1.5 font-sans"><label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Special Requests</label><textarea value={specialNotes} onChange={(e) => setSpecialNotes(e.target.value)} rows={3} placeholder="Allergies, dietary needs, wheelchair access..." className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500" /></div>
                  <div className="bg-gold-50 border border-gold-200/50 p-4 rounded-sm flex items-start gap-3 font-sans">
                    <input type="checkbox" id="vip" checked={isVipPackage} onChange={(e) => setIsVipPackage(e.target.checked)} className="w-4 h-4 text-gold-600 focus:ring-gold-500 border-stone-300 rounded mt-0.5 cursor-pointer" />
                    <div className="space-y-1">
                      <label htmlFor="vip" className="text-sm font-bold text-stone-900 uppercase tracking-wide flex items-center gap-1.5 cursor-pointer"><Sparkles className="w-3.5 h-3.5 text-gold-500 fill-gold-500" /> Add Champagne Arrival &amp; Sommelier Care</label>
                      <p className="text-[12px] text-stone-500">Welcomed with Dom P\u00e9rignon or Krsta\u010d White Sparkling upon arrival, plus personal sommelier wine pairing.</p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-stone-100 flex justify-between font-sans">
                    <button type="button" onClick={() => setStep(2)} className="border border-stone-300 hover:border-stone-500 px-6 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all cursor-pointer">Back</button>
                    <button type="submit" disabled={isSubmitting} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-3 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-500 disabled:opacity-50 cursor-pointer flex items-center gap-2">
                      {isSubmitting ? <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Securing...</> : 'Finalize Reservation'}
                    </button>
                  </div>
                </form>
              )}

              {step === 4 && (
                <div className="space-y-6 text-center py-6 animate-fade-in-up font-sans">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto"><CheckCircle2 className="w-10 h-10" /></div>
                  <div className="space-y-2">                <h3 className="serif-heading text-3xl font-bold text-stone-900">Your Table is Secured</h3><p className="text-stone-500 text-base">Confirmation sent to {email}.</p></div>
                  <div className="border border-stone-200 bg-[#F5F3EF] rounded-md p-6 max-w-md mx-auto text-left space-y-4 shadow-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gold-200/20 rounded-full blur-xl"></div>
                    <div className="flex justify-between items-center border-b border-stone-300 pb-3">
                      <div className="flex items-center gap-2"><Ticket className="w-5 h-5 text-gold-500" /><span className="text-sm font-bold text-stone-800 uppercase tracking-widest">Reservation Ticket</span></div>
                      <span className="text-sm font-bold text-gold-700 bg-gold-100 px-2 py-0.5 rounded-sm">{bookingRef}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                                             <div><span className="text-stone-400 uppercase tracking-wider text-[9px] block">Name</span><span className="text-stone-800 font-bold block">{fullName}</span></div>
                                             <div><span className="text-stone-400 uppercase tracking-wider text-[9px] block">Table</span><span className="text-stone-800 font-bold block">Table {selectedTable}</span></div>
                                             <div><span className="text-stone-400 uppercase tracking-wider text-[9px] block">Date</span><span className="text-stone-800 font-bold block">{date} at {time}</span></div>
                                             <div><span className="text-stone-400 uppercase tracking-wider text-[9px] block">Guests</span><span className="text-stone-800 font-bold block">{guests}</span></div>
                       {isVipPackage && <div className="col-span-2 bg-gold-50 p-2 rounded-sm text-[10px] text-gold-700 font-semibold flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 fill-gold-500" />Sommelier &amp; Champagne arranged.</div>}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-6">
                    <button onClick={() => window.print()} className="flex items-center justify-center gap-2 border border-stone-300 text-stone-800 px-6 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all cursor-pointer"><Printer className="w-4 h-4" /> Print</button>
                    <button onClick={() => { setStep(1); setSelectedTable(null); setFullName(''); setEmail(''); setPhone(''); setSpecialNotes(''); setIsVipPackage(false); }} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer">Book Another</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
