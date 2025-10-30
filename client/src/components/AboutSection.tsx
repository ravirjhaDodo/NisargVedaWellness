import { Leaf, Heart, Sparkles } from 'lucide-react';
import aboutImage from '@assets/generated_images/Hands_with_herbs_lifestyle_f0e6b0be.png';
import jonaImage from '@assets/Jana1_1761848381245.jpg';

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
      <div className="max-w-7xl mx-auto space-y-20">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
              <img
                src={jonaImage}
                alt="Jona - Founder & Lead Wellness Practitioner"
                className="w-full h-full object-cover"
                data-testid="img-founder"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-6">
              Meet Jona
            </h2>
            <div className="w-24 h-px bg-primary mb-8" />
            <p className="text-xl font-serif italic text-foreground/90 mb-6">
              Founder & Lead Wellness Practitioner
            </p>
            <p className="text-lg text-foreground leading-relaxed mb-6">
              With over 15 years of experience in Ayurvedic wellness and holistic healing, Jona founded NisargVEDA to share the transformative power of ancient healing traditions with the modern world.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              Trained in traditional Ayurvedic medicine in Kerala, India, Jona combines ancestral knowledge with contemporary wellness practices to create personalized healing experiences. Her approach focuses on treating the root cause rather than symptoms, helping clients achieve lasting balance and vitality.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              "Wellness is not a destination, but a journey of self-discovery. Through Ayurveda, we learn to listen to our bodies and honor what they need to thrive."
            </p>
            <p className="text-sm text-foreground/70 mt-4 italic">— Jona, Founder</p>
          </div>
        </div>
      </div>
    </section>
  );
}
