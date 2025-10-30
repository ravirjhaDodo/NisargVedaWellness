import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ProductsSection from '@/components/ProductsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BookingDialog from '@/components/BookingDialog';
import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header onBookNowClick={() => setIsBookingOpen(true)} />
      <HeroSection onBookNowClick={() => setIsBookingOpen(true)} />
      <ServicesSection />
      <ProductsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <BookingDialog open={isBookingOpen} onOpenChange={setIsBookingOpen} />
      <ChatWidget />
    </div>
  );
}
