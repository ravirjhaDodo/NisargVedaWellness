import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import heroImage from '@assets/generated_images/Nature_healing_hero_background_ff574c2f.png';

interface HeroSectionProps {
  onBookNowClick?: () => void;
}

export default function HeroSection({ onBookNowClick }: HeroSectionProps) {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-serif font-light text-white mb-6 leading-tight">
          Where Nature Heals
        </h1>
        <p className="text-xl md:text-2xl font-accent italic text-white/90 mb-8 tracking-wide">
          Ancient Veda. Modern Wellness.
        </p>
        <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Experience the transformative power of authentic Ayurvedic wisdom combined with contemporary luxury wellness practices.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            variant="default"
            className="rounded-full px-8"
            onClick={onBookNowClick}
            data-testid="button-hero-book"
          >
            Begin Your Journey
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            data-testid="button-hero-explore"
          >
            Explore Services
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-white/70" />
      </div>
    </section>
  );
}
