import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Testimonial } from '@shared/schema';

export default function TestimonialsSection() {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ['/api/testimonials'],
  });

  if (isLoading) {
    return (
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">Client Stories</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-24 px-6 bg-background" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">Client Stories</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover what our clients say about their transformative wellness journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6 hover-elevate" data-testid={`testimonial-card-${testimonial.id}`}>
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="w-12 h-12">
                  {testimonial.clientImage && (
                    <AvatarImage src={testimonial.clientImage} alt={testimonial.clientName} />
                  )}
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {testimonial.clientName.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground" data-testid={`testimonial-name-${testimonial.id}`}>
                    {testimonial.clientName}
                  </h3>
                  <div className="flex mt-1" data-testid={`testimonial-rating-${testimonial.id}`}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Number(testimonial.rating) ? 'text-yellow-500' : 'text-muted-foreground'}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground italic leading-relaxed" data-testid={`testimonial-text-${testimonial.id}`}>
                "{testimonial.testimonial}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
