import { useState, useEffect } from 'react';
import { X, Calendar, Clock, Users, Map, Sparkles, CheckCircle, Phone } from 'lucide-react';
import { useBooking } from '../../App';

const timeSlots = ['08:00','09:30','11:00','12:30','14:00','15:30','17:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00','23:00'];

export default function BookingModal() {
  const { isBookingOpen, closeBooking, preSelectedDish, setDish } = useBooking();
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [ref, setRef] = useState('');

  useEffect(() => {
    if (isBookingOpen) {
      setStep(1); setConfirmed(false); setSubmitting(false);
      const d = new Date(); d.setDate(d.getDate() + 1);
      setDate(d.toISOString().split('T')[0]);
      setTime('20:00'); setGuests(2); setName(''); setEmail(''); setPhone(''); setNotes('');
      if (preSelectedDish) {
        setNotes(`Special Interest: Table reserved specifically to savor the legendary "${preSelectedDish}".`);
      }
    }
  }, [isBookingOpen, preSelectedDish]);

  if (!isBookingOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setSubmitting(true);
    setTimeout(() => {
      setRef(`PM-${Math.floor(1000 + Math.random() * 9000)}-UL`);
      setSubmitting(false);
      setConfirmed(true);
      setDish('');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-soft-fade">
      <div className="bg-[#FCFBF9] rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200/60 animate-fade-in-up relative">
        <button onClick={() => { closeBooking(); setDish(''); }} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#FCFBF9]/90 hover:bg-stone-900 text-stone-800 hover:text-white flex items-center justify-center shadow-md border border-stone-200 transition-all cursor-pointer" title="Close">
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8">
          {!confirmed ? (
            <>
              <div className="text-center space-y-2 mb-8">
                <h2 className="serif-heading text-3xl font-bold text-stone-900">Reserve Your Table</h2>
                <p className="text-stone-500 text-base font-sans">Experience fine dining at Plaza Porto Milena, Ulcinj</p>
              </div>

              {step === 1 && (
                <div className="space-y-6 animate-fade-in-up">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gold-500" /> Date
                      </label>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                        <Users className="w-4 h-4 text-gold-500" /> Guests
                      </label>
                      <select value={guests} onChange={(e) => setGuests(parseInt(e.target.value))} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500">
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n===1?'Guest':'Guests'}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-3 font-sans">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold-500" /> Time
                    </label>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {timeSlots.map(slot => (
                        <button key={slot} onClick={() => setTime(slot)} className={`py-2 rounded-sm text-sm font-semibold tracking-wider border transition-all duration-300 cursor-pointer ${time === slot ? 'bg-gold-500 text-white border-gold-500 shadow-sm' : 'bg-white hover:bg-gold-50/50 text-stone-700 border-stone-200'}`}>{slot}</button>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <button onClick={() => setStep(2)} disabled={!date} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-3 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">Continue</button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in-up font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-bold text-stone-600 uppercase tracking-wider">Full Name *</label>
                      <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jovana Ruzic" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Email *</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jovana@example.com" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Phone *</label>
                      <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+382 69 241 144" className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Occasion</label>
                      <select value="" onChange={() => {}} className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-base focus:outline-none focus:border-gold-500">
                        <option value="">Casual Dining</option>
                        <option>Birthday</option>
                        <option>Anniversary</option>
                        <option>Business Dinner</option>
                        <option>Romantic Proposal</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[12px] font-bold text-stone-600 uppercase tracking-wider">Special Requests</label>
                    <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Allergies, dietary needs, or special arrangements..." className="w-full bg-[#F5F3EF] border border-stone-200 rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500" />
                  </div>
                  <div className="bg-gold-50 border border-gold-200/50 p-3 rounded-sm text-sm text-stone-600 leading-relaxed flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                    <span>Smart elegant dress code requested. Tables held for 20 minutes past booking time.</span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-stone-100">
                    <button type="button" onClick={() => setStep(1)} className="border border-stone-300 hover:border-stone-500 px-6 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all cursor-pointer">Back</button>
                    <button type="submit" disabled={submitting} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-3 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2">
                      {submitting ? (
                        <><svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Securing...</>
                      ) : 'Confirm Reservation'}
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="text-center py-8 space-y-6 animate-fade-in-up font-sans">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto"><CheckCircle className="w-10 h-10" /></div>
              <div className="space-y-2">
                <h3 className="serif-heading text-3xl font-bold text-stone-900">Your Table is Secured</h3>
                <p className="text-stone-500 text-base">Confirmation sent to {email}. Reference: <strong className="text-gold-600">{ref}</strong></p>
              </div>
              <div className="border border-stone-200 bg-[#F5F3EF] rounded-md p-6 max-w-sm mx-auto text-left space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div><span className="text-stone-400 uppercase tracking-wider block">Date</span><span className="text-stone-800 font-bold">{date}</span></div>
                  <div><span className="text-stone-400 uppercase tracking-wider block">Time</span><span className="text-stone-800 font-bold">{time}</span></div>
                  <div><span className="text-stone-400 uppercase tracking-wider block">Guests</span><span className="text-stone-800 font-bold">{guests}</span></div>
                  <div><span className="text-stone-400 uppercase tracking-wider block">Ref</span><span className="text-gold-700 font-bold">{ref}</span></div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                <a href="tel:+38269241144" className="flex items-center justify-center gap-2 border border-stone-300 hover:border-stone-500 text-stone-800 px-6 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all cursor-pointer">
                  <Phone className="w-4 h-4" /> Call Us
                </a>
                <button onClick={() => { closeBooking(); setDish(''); }} className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-2.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer">Done</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
