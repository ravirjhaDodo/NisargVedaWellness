import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ProductsSection from '@/components/ProductsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BookingDialog from '@/components/BookingDialog';
import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);

  const handleBookService = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Header onBookNowClick={() => setIsBookingOpen(true)} />
      <HeroSection onBookNowClick={() => setIsBookingOpen(true)} />
      <ServicesSection onBookService={handleBookService} />
      <ProductsSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <BookingDialog
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
        preselectedServiceId={preselectedServiceId}
      />
      <ChatWidget />
    </div>
  );
}
