import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import serumImage from '@assets/generated_images/Herbal_face_serum_product_ca90a187.png';
import oilImage from '@assets/generated_images/Ayurvedic_body_oil_product_92d70e7f.png';
import creamImage from '@assets/generated_images/Herbal_face_cream_product_15f4eb5d.png';
import hairOilImage from '@assets/generated_images/Ayurvedic_hair_oil_product_c2909d63.png';
import balmImage from '@assets/generated_images/Herbal_cleansing_balm_product_bd0dc61d.png';
import butterImage from '@assets/generated_images/Ayurvedic_body_butter_product_852bf808.png';

const products = [
  {
    id: 1,
    name: 'Radiance Face Serum',
    image: serumImage,
    category: 'Skincare',
    ingredients: 'Turmeric, Saffron, Rose',
    price: '$68',
    bestseller: true,
  },
  {
    id: 2,
    name: 'Ayurvedic Body Oil',
    image: oilImage,
    category: 'Body Care',
    ingredients: 'Sesame, Jasmine, Sandalwood',
    price: '$54',
    bestseller: false,
  },
  {
    id: 3,
    name: 'Herbal Face Cream',
    image: creamImage,
    category: 'Skincare',
    ingredients: 'Aloe Vera, Neem, Ashwagandha',
    price: '$72',
    bestseller: true,
  },
  {
    id: 4,
    name: 'Hair Growth Oil',
    image: hairOilImage,
    category: 'Hair Care',
    ingredients: 'Brahmi, Bhringraj, Amla',
    price: '$48',
    bestseller: false,
  },
  {
    id: 5,
    name: 'Cleansing Balm',
    image: balmImage,
    category: 'Skincare',
    ingredients: 'Mint, Aloe, Cucumber',
    price: '$42',
    bestseller: false,
  },
  {
    id: 6,
    name: 'Body Butter',
    image: butterImage,
    category: 'Body Care',
    ingredients: 'Shea, Cocoa, Marigold',
    price: '$56',
    bestseller: true,
  },
];

const categories = ['All', 'Skincare', 'Body Care', 'Hair Care'];

export default function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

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
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover-elevate transition-all duration-300 group"
              data-testid={`card-product-${product.id}`}
            >
              <div className="aspect-square overflow-hidden relative">
                {product.bestseller && (
                  <Badge className="absolute top-4 right-4 z-10 bg-primary/90">
                    Bestseller
                  </Badge>
                )}
                <img
                  src={product.image}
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
                  <span className="text-2xl font-medium text-primary">{product.price}</span>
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
