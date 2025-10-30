import { Leaf, Heart, Sparkles } from 'lucide-react';
import aboutImage from '@assets/generated_images/Hands_with_herbs_lifestyle_f0e6b0be.png';

const values = [
  {
    icon: Leaf,
    title: 'Pure & Natural',
    description: 'Only the finest organic botanicals, ethically sourced from sustainable farms.',
  },
  {
    icon: Heart,
    title: 'Ancient Wisdom',
    description: '5000 years of Ayurvedic knowledge passed down through generations of healers.',
  },
  {
    icon: Sparkles,
    title: 'Modern Luxury',
    description: 'Contemporary formulations that honor tradition while embracing innovation.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-6">
              Our Philosophy
            </h2>
            <div className="w-24 h-px bg-primary mb-8" />
            <p className="text-lg text-foreground leading-relaxed mb-6">
              NisargVEDA was born from a deep reverence for nature's healing power and the timeless wisdom of Ayurveda. Our name combines "Nisarg" (nature in Sanskrit) with "VEDA" (knowledge), embodying our commitment to natural wellness.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Each product and treatment is crafted with intention, blending traditional Ayurvedic principles with modern luxury. We believe in holistic wellness—nurturing not just the body, but also the mind and spirit through nature's purest offerings.
            </p>
            <div className="space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex gap-4" data-testid={`value-${index}`}>
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-medium text-foreground mb-1">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-xl">
              <img
                src={aboutImage}
                alt="Hands holding fresh herbs"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
