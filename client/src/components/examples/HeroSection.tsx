import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return <HeroSection onBookNowClick={() => console.log('Book Now clicked')} />;
}
