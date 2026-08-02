import { useState } from 'react';
import { Plus, Minus, HelpCircle, ArrowRight } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      category: 'Location & Arrival',
      question: 'Where is Plaza Porto Milena located in Ulcinj?',
      answer: 'Plaza Porto Milena is located on the Velika Plaza R-17 road (85360 Ulcinj, Montenegro), nestled right alongside the historic Porto Milena channel. We are just a few minutes\u2019 drive from the famous 13-kilometer long beach (Long Beach/Velika Plaza) and a short drive from Ulcinj Old Town, making us the perfect culinary stop for travelers and locals alike.'
    },
    {
      category: 'Parking & Accessibility',
      question: 'Is there parking available at the restaurant?',
      answer: 'Yes, we provide plenty of spacious, complimentary, and secure parking directly on-site for all our dining guests. Arrival and departure are completely stress-free, even for large tour groups or private events.'
    },
    {
      category: 'Signature Cuisine',
      question: 'What are the signature dishes at Plaza Porto Milena?',
      answer: 'Our menu celebrates Mediterranean flavours with hand-crafted pasta dishes like Spaghetti alla Puttanesca and Saffron Risotto, fresh Adriatic seafood including Grilled Salmon and Seafood Linguine, wood-fired pizzas, hearty soft shell tacos, and a variety of vibrant salads and desserts. We also cater to vegetarian and gluten-free dietary preferences.'
    },
    {
      category: 'Events & Privacy',
      question: 'Do you have a private dining room for business or private events?',
      answer: 'Yes, we feature a highly elegant, soundproofed Private Dining Salon that accommodates up to 35 guests. It is fully equipped for business presentations, corporate dinners, private family birthdays, or romantic events, complete with customizable multi-course menus and dedicated sommelier service.'
    },
    {
      category: 'Dietary Options',
      question: 'Do you offer vegan, vegetarian, or gluten-free options?',
      answer: 'Absolutely. We offer a dedicated selection of vegan, vegetarian, and gluten-free culinary creations, such as our Truffle & Wild Mushroom Risotto and Charred Spiced Cauliflower Steak. If you have severe allergies, please let us know in your booking notes so our kitchen can take special precautions.'
    },
    {
      category: 'Operating Hours & Wi-Fi',
      question: 'What are your working hours, and do you offer free Wi-Fi?',
      answer: 'Plaza Porto Milena is open daily from 8:00 AM until 1:00 AM. We serve breakfast, lunch, and dinner. Complimentary high-speed Wi-Fi is accessible throughout our indoor salon and outdoor terrace, perfect for digital nomads or business dinners.'
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#FCFBF9] border-t border-stone-200/40 relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <div className="text-gold-500 font-bold uppercase tracking-[0.25em] text-sm font-sans">
            Curated Answers
          </div>
          <h2 className="serif-heading text-5xl sm:text-6xl text-stone-900">
            Frequently Asked <span className="serif-italic text-gold-500">Questions</span>
          </h2>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
          <p className="text-stone-500 font-sans text-base sm:text-lg leading-relaxed">
            Essential dining, location, and service inquiries answered for our esteemed guests.
          </p>
        </div>

        <div className="space-y-4 font-sans">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#F5F3EF] rounded-md border border-stone-200/50 overflow-hidden transition-all duration-500 shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gold-50/20 transition-colors duration-300 focus:outline-none cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-gold-600 font-extrabold block">
                      {faq.category}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center border border-stone-200 text-stone-700 shadow-sm">
                    {isOpen ? <Minus className="w-4 h-4 text-gold-600" /> : <Plus className="w-4 h-4 text-stone-400" />}
                  </div>
                </button>

                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-64 opacity-100 border-t border-stone-200/40' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 py-5 text-sm sm:text-base text-stone-600 leading-relaxed space-y-3">
                    <p>{faq.answer}</p>
                    {idx === 2 && (
                      <div className="flex items-center gap-1.5 text-gold-700 font-semibold text-sm pt-1">
                        <HelpCircle className="w-4 h-4" />
                        <span>Guests frequently compliment our homemade pasta and fresh seafood.</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-stone-900 text-white rounded-lg p-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="space-y-2 relative z-10 text-center md:text-left max-w-lg">
            <h3 className="serif-heading text-2xl sm:text-3xl font-bold text-gold-400">Have an Unanswered Question?</h3>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              Our front desk is active daily to answer booking queries, dietary accommodations, or custom event plans.
            </p>
          </div>

          <a
            href="tel:+38269241144"
            className="relative z-10 flex-shrink-0 flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-sm text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
          >
            Call +382 69 241 144
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
