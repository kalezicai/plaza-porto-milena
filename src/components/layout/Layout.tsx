import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import BookingModal from '../modals/BookingModal';

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#FCFBF9] text-stone-800 antialiased selection:bg-gold-200 selection:text-gold-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BookingModal />
    </div>
  );
}
