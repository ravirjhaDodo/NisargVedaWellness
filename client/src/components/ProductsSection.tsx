import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '@shared/schema';
import serumImage from '@assets/generated_images/Herbal_face_serum_product_ca90a187.png';
import oilImage from '@assets/generated_images/Ayurvedic_body_oil_product_92d70e7f.png';
import creamImage from '@assets/generated_images/Herbal_face_cream_product_15f4eb5d.png';
import hairOilImage from '@assets/generated_images/Ayurvedic_hair_oil_product_c2909d63.png';
import balmImage from '@assets/generated_images/Herbal_cleansing_balm_product_bd0dc61d.png';
import butterImage from '@assets/generated_images/Ayurvedic_body_butter_product_852bf808.png';

const productImages: Record<string, string> = {
  'Radiance Face Serum': serumImage,
  'Ayurvedic Body Oil': oilImage,
  'Herbal Face Cream': creamImage,
  'Hair Growth Oil': hairOilImage,
  'Cleansing Balm': balmImage,
  'Body Butter': butterImage,
};

export default function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const categories = ['All', ...Array.from(new Set(products?.map(p => p.category) || []))];
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products?.filter(p => p.category === selectedCategory);

  if (isLoading) {
    return (
      <section id="products" className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
              Our Collection
            </h2>
            <div className="w-24 h-px bg-primary mx-auto mb-6" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="h-96 animate-pulse bg-muted" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4">
            Our Collection
          </h2>
          <div className="w-24 h-px bg-primary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Handcrafted with pure botanicals and ancient Ayurvedic wisdom
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className="rounded-full"
              onClick={() => setSelectedCategory(category)}
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts?.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover-elevate transition-all duration-300 group"
              data-testid={`card-product-${product.id}`}
            >
              <div className="aspect-square overflow-hidden relative">
                {product.bestseller === 1 && (
                  <Badge className="absolute top-4 right-4 z-10 bg-primary/90">
                    Bestseller
                  </Badge>
                )}
                <img
                  src={productImages[product.name] || serumImage}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="text-xs text-muted-foreground mb-2">{product.category}</div>
                <h3 className="text-xl font-serif font-medium text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Key ingredients: {product.ingredients}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-medium text-primary">${product.price}</span>
                  <Button
                    size="icon"
                    variant="outline"
                    className="rounded-full"
                    data-testid={`button-add-to-cart-${product.id}`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
