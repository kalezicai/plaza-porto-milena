import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { useBooking } from '../../App';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Reservations', path: '/reservations' },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Private Dining', path: '/private-dining' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { openBooking } = useBooking();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled
        ? 'bg-[#FCFBF9]/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.02)] border-b border-stone-200/50 py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        <Link to="/" className="group text-left flex flex-col">
          <span className="serif-heading text-xl sm:text-3xl font-semibold tracking-wide text-stone-900 group-hover:text-gold-500 transition-colors duration-300">
            PLAZA PORTO MILENA
          </span>
          <span className="text-[11px] uppercase tracking-[0.25em] text-gold-500 font-medium font-sans">
            Fine Dining & Steakhouse &bull; Ulcinj
          </span>
        </Link>

        <nav className="hidden lg:flex items-center space-x-8 font-sans">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium tracking-wide transition-colors duration-300 gold-link-hover ${
                  isActive ? 'text-gold-600' : 'text-stone-700 hover:text-gold-500'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center space-x-6">
          <a href="tel:+38269241144" className="flex items-center text-stone-700 hover:text-gold-500 text-base font-medium transition-colors duration-300 gap-2">
            <Phone className="w-4 h-4 text-gold-500" />
            <span className="tracking-wide">+382 69 241 144</span>
          </a>
          <button onClick={openBooking} className="flex items-center gap-2 bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white px-6 py-2.5 rounded-sm text-sm font-semibold tracking-[0.15em] uppercase transition-all duration-500 hover:shadow-[0_8px_24px_rgba(197,168,128,0.25)] cursor-pointer">
            <Calendar className="w-3.5 h-3.5" />
            Book Now
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-4">
          <a href="tel:+38269241144" className="p-2 bg-stone-100 rounded-full text-stone-700 hover:text-gold-500 transition-colors duration-300" title="Call Restaurant">
            <Phone className="w-4 h-4" />
          </a>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-stone-800 hover:text-gold-500 transition-colors cursor-pointer" aria-label="Toggle Menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden fixed inset-x-0 top-[60px] bg-[#FCFBF9] border-b border-stone-200/80 shadow-xl transition-all duration-500 ease-in-out z-40 ${
        isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}>
        <div className="px-6 py-8 flex flex-col space-y-4 font-sans">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-lg font-medium tracking-wide text-left py-2 border-b border-stone-100 ${
                location.pathname === link.path ? 'text-gold-600' : 'text-stone-800 hover:text-gold-500'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col space-y-4">
            <a href="tel:+38269241144" className="flex items-center text-stone-800 hover:text-gold-500 font-medium text-base py-2 gap-3">
              <Phone className="w-4.5 h-4.5 text-gold-500" />
              <span>Call Us: +382 69 241 144</span>
            </a>
            <button onClick={openBooking} className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-gold-500 text-[#FCFBF9] hover:text-white py-3.5 rounded-sm text-base font-bold tracking-widest uppercase transition-all duration-500 cursor-pointer">
              <Calendar className="w-4 h-4" />
              Book a Table
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
