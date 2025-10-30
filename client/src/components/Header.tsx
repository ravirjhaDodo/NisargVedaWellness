import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookNowClick?: () => void;
}

export default function Header({ onBookNowClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className={`text-2xl font-serif font-light transition-colors ${
              isScrolled ? 'text-primary' : 'text-white'
            }`}>
              NisargVEDA
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isScrolled 
                    ? 'text-foreground hover:text-primary' 
                    : 'text-white/90 hover:text-white'
                }`}
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant={isScrolled ? "default" : "outline"}
              className={`rounded-full transition-all ${
                !isScrolled ? 'border-white/50 text-white hover:bg-white/10 hover:border-white' : ''
              }`}
              onClick={onBookNowClick}
              data-testid="button-book-now"
            >
              Book Now
            </Button>
          </div>

          <button
            className={`md:hidden transition-colors ${
              isScrolled ? 'text-foreground' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className={`md:hidden py-6 space-y-4 border-t transition-colors ${
            isScrolled ? 'bg-background border-border' : 'bg-black/30 backdrop-blur-md border-white/10'
          }`}>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`block text-base font-medium transition-colors ${
                  isScrolled 
                    ? 'text-foreground hover:text-primary' 
                    : 'text-white/90 hover:text-white'
                }`}
                data-testid={`link-mobile-${item.label.toLowerCase()}`}
              >
                {item.label}
              </a>
            ))}
            <Button
              variant={isScrolled ? "default" : "outline"}
              className={`w-full rounded-full transition-all ${
                !isScrolled ? 'border-white/50 text-white hover:bg-white/10 hover:border-white' : ''
              }`}
              onClick={onBookNowClick}
              data-testid="button-mobile-book"
            >
              Book Now
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
