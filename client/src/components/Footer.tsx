import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const quickLinks = ['Services', 'Products', 'About', 'Contact', 'Blog'];
  const policies = ['Privacy Policy', 'Terms of Service', 'Refund Policy'];

  return (
    <footer className="bg-card border-t py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-light text-primary mb-4">NisargVEDA</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Where ancient Ayurvedic wisdom meets modern wellness. Experience nature's healing power.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover-elevate transition-all"
                data-testid="link-social-facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover-elevate transition-all"
                data-testid="link-social-instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover-elevate transition-all"
                data-testid="link-social-twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover-elevate transition-all"
                data-testid="link-social-youtube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${link.toLowerCase()}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>34252 Pinnacles Dr</li>
              <li>Union City, CA 94587</li>
              <li>+1 650 7221748</li>
              <li>jonajha@nisargveda.com</li>
              <li>jonajha@gmail.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to receive wellness tips and exclusive offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 text-sm rounded-md border bg-background"
                data-testid="input-newsletter"
              />
              <button
                className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover-elevate"
                data-testid="button-subscribe"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 NisargVEDA. All rights reserved.
          </p>
          <div className="flex gap-6">
            {policies.map((policy) => (
              <a
                key={policy}
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                data-testid={`link-policy-${policy.toLowerCase().replace(/\s/g, '-')}`}
              >
                {policy}
              </a>
            ))}
            <a
              href="/admin/login"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-footer-admin"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
