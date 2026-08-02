import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { SeoHead, siteUrl, breadcrumbSchema } from '../hooks/useSeo';
import { useState } from 'react';
import { useBooking } from '../App';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const { openBooking } = useBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <>
      <SeoHead
        title="Contact Us | Plaza Porto Milena | Fine Dining in Ulcinj, Montenegro"
        description="Get in touch with Plaza Porto Milena in Ulcinj, Montenegro. Call +382 69 241 144, email info@portomilena.me, or visit us at Velika Plaza R-17. Reserve your table online."
        keywords="contact Plaza Porto Milena, Porto Milena restaurant phone, restaurant Ulcinj contact, fine dining Montenegro address, restaurants near Velika Plaza, Porto Milena email, Ulcinj restaurant booking"
        canonical={`${siteUrl}/contact`}
        jsonLd={breadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Contact', url: `${siteUrl}/contact` },
        ])}
      />

      <section className="pt-32 pb-24 bg-[#FCFBF9] min-h-screen">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">Get in Touch</div>
            <h1 className="serif-heading text-5xl sm:text-6xl text-stone-900">Contact <span className="serif-italic text-gold-500">Us</span></h1>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-stone-500 font-sans text-base sm:text-lg">We would love to hear from you. Reach out for reservations, private events, or any inquiries.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#F5F3EF] rounded-lg p-8 border border-stone-200/50 space-y-6">
                <h2 className="serif-heading text-3xl font-bold text-stone-900">Visit Us</h2>
                <div className="space-y-5 font-sans text-base">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div><span className="block font-bold text-stone-900">Address</span><span className="text-stone-500 text-base">Velika Plaza R-17, Ulcinj 85360, Montenegro</span></div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div><span className="block font-bold text-stone-900">Phone</span><a href="tel:+38269241144" className="text-gold-600 hover:text-gold-700 font-semibold text-base">+382 69 241 144</a></div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div><span className="block font-bold text-stone-900">Email</span><a href="mailto:info@portomilena.me" className="text-stone-500 hover:text-stone-700 text-base">info@portomilena.me</a></div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                    <div><span className="block font-bold text-stone-900">Hours</span><span className="text-stone-500 text-base">Open Daily: 8:00 AM &ndash; 1:00 AM</span></div>
                  </div>
                </div>
              </div>

              <div className="w-full h-48 rounded-md overflow-hidden border border-stone-200/60 shadow-sm">
                <iframe title="Plaza Porto Milena Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3013.9182377284705!2d19.259166699999998!3d41.9055556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134e1507f8b9cbdb%3A0xe7a56114400cb57e!2sPorto%20Milena%20Restaurant!5e0!3m2!1sen!2sme!4v1700000000000" className="w-full h-full border-none" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>

              <button onClick={openBooking} className="w-full bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white py-4 rounded-sm text-sm font-bold tracking-[0.15em] uppercase transition-all duration-500 cursor-pointer">Make a Reservation</button>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#F5F3EF] rounded-lg p-8 border border-stone-200/50">
                <h2 className="serif-heading text-3xl font-bold text-stone-900 mb-6">Send Us a Message</h2>
                {sent ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-md p-6 text-center space-y-2">
                    <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                    <p className="text-emerald-800 font-sans text-base font-semibold">Message sent successfully! We will respond within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Full Name *</label>
                        <input type="text" required placeholder="Your name" className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Email *</label>
                        <input type="email" required placeholder="your@email.com" className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Phone</label>
                      <input type="tel" placeholder="+382 XX XXX XXX" className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Subject</label>
                      <select className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500">
                        <option>General Inquiry</option><option>Reservation Question</option><option>Private Event</option><option>Feedback</option><option>Other</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Message *</label>
                      <textarea required rows={5} placeholder="Tell us how we can help you..." className="w-full bg-white border border-stone-200 rounded-sm px-4 py-3 text-base focus:outline-none focus:border-gold-500"></textarea>
                    </div>
                    <button type="submit" className="bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-8 py-3.5 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-500 cursor-pointer flex items-center gap-2">
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
