import { Routes, Route } from 'react-router-dom';
import { useState, createContext, useContext } from 'react';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ReservationsPage from './pages/ReservationsPage';
import ReviewsPage from './pages/ReviewsPage';
import PrivateDiningPage from './pages/PrivateDiningPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';

interface BookingContextType {
  isBookingOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
  preSelectedDish: string;
  setDish: (dish: string) => void;
}

export const BookingContext = createContext<BookingContextType>({
  isBookingOpen: false,
  openBooking: () => {},
  closeBooking: () => {},
  preSelectedDish: '',
  setDish: () => {},
});

export const useBooking = () => useContext(BookingContext);

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preSelectedDish, setPreSelectedDish] = useState('');

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);
  const setDish = (dish: string) => setPreSelectedDish(dish);

  return (
    <BookingContext.Provider value={{ isBookingOpen, openBooking, closeBooking, preSelectedDish, setDish }}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/reservations" element={<ReservationsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/private-dining" element={<PrivateDiningPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
        </Route>
      </Routes>
    </BookingContext.Provider>
  );
}
