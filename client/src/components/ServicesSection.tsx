import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock } from 'lucide-react';
import spaImage from '@assets/generated_images/Spa_massage_treatment_service_978eae59.png';
import yogaImage from '@assets/generated_images/Yoga_and_meditation_service_70bc698d.png';
import consultationImage from '@assets/generated_images/Ayurvedic_consultation_service_831bcb83.png';
import therapyImage from '@assets/generated_images/Herbal_therapy_treatment_service_9ec0f296.png';

const services = [
  {
    id: 1,
    name: 'Abhyanga Massage',
    image: spaImage,
    description: 'Traditional full-body Ayurvedic oil massage promoting deep relaxation and rejuvenation.',
    duration: '90 min',
    price: '$180',
  },
  {
    id: 2,
    name: 'Yoga & Meditation',
    image: yogaImage,
    description: 'Personalized yoga sessions combined with guided meditation for holistic wellness.',
    duration: '60 min',
    price: '$120',
  },
  {
    id: 3,
    name: 'Ayurvedic Consultation',
    image: consultationImage,
    description: 'Comprehensive dosha analysis and personalized wellness plan with our practitioners.',
    duration: '45 min',
    price: '$150',
  },
  {
    id: 4,
    name: 'Herbal Steam Therapy',
    image: therapyImage,
    description: 'Detoxifying steam treatment infused with medicinal herbs for purification.',
    duration: '30 min',
    price: '$85',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
            Our Services
          </h2>
          <div className="w-24 h-px bg-primary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover ancient healing practices tailored for modern life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              className="overflow-hidden hover-elevate transition-all duration-300 group"
              data-testid={`card-service-${service.id}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-medium text-foreground mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}</span>
                  </div>
                  <span className="text-lg font-medium text-primary">{service.price}</span>
                </div>
                <Button
                  variant="outline"
                  className="w-full rounded-full"
                  data-testid={`button-book-service-${service.id}`}
                >
                  Book Session
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
