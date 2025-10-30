import { storage } from "./storage";

async function seed() {
  console.log("Seeding database...");

  // Seed services
  const services = [
    {
      name: "Abhyanga Massage",
      description: "Traditional full-body Ayurvedic oil massage promoting deep relaxation and rejuvenation.",
      duration: "90 min",
      price: "180.00",
      imageUrl: null,
      category: "Massage",
    },
    {
      name: "Yoga & Meditation",
      description: "Personalized yoga sessions combined with guided meditation for holistic wellness.",
      duration: "60 min",
      price: "120.00",
      imageUrl: null,
      category: "Yoga",
    },
    {
      name: "Ayurvedic Consultation",
      description: "Comprehensive dosha analysis and personalized wellness plan with our practitioners.",
      duration: "45 min",
      price: "150.00",
      imageUrl: null,
      category: "Consultation",
    },
    {
      name: "Herbal Steam Therapy",
      description: "Detoxifying steam treatment infused with medicinal herbs for purification.",
      duration: "30 min",
      price: "85.00",
      imageUrl: null,
      category: "Therapy",
    },
  ];

  for (const service of services) {
    await storage.createService(service);
  }

  // Seed products
  const products = [
    {
      name: "Radiance Face Serum",
      description: "Luxurious face serum infused with turmeric and saffron for glowing skin",
      category: "Skincare",
      ingredients: "Turmeric, Saffron, Rose",
      price: "68.00",
      imageUrl: null,
      stock: 24,
      bestseller: 1,
    },
    {
      name: "Ayurvedic Body Oil",
      description: "Nourishing body oil with sesame and jasmine for deep moisturization",
      category: "Body Care",
      ingredients: "Sesame, Jasmine, Sandalwood",
      price: "54.00",
      imageUrl: null,
      stock: 18,
      bestseller: 0,
    },
    {
      name: "Herbal Face Cream",
      description: "Rich face cream with aloe vera and neem for healthy, radiant skin",
      category: "Skincare",
      ingredients: "Aloe Vera, Neem, Ashwagandha",
      price: "72.00",
      imageUrl: null,
      stock: 31,
      bestseller: 1,
    },
    {
      name: "Hair Growth Oil",
      description: "Ayurvedic hair oil with brahmi and bhringraj for stronger, healthier hair",
      category: "Hair Care",
      ingredients: "Brahmi, Bhringraj, Amla",
      price: "48.00",
      imageUrl: null,
      stock: 22,
      bestseller: 0,
    },
    {
      name: "Cleansing Balm",
      description: "Gentle cleansing balm with mint and aloe for fresh, clean skin",
      category: "Skincare",
      ingredients: "Mint, Aloe, Cucumber",
      price: "42.00",
      imageUrl: null,
      stock: 27,
      bestseller: 0,
    },
    {
      name: "Body Butter",
      description: "Ultra-rich body butter with shea and cocoa for silky smooth skin",
      category: "Body Care",
      ingredients: "Shea, Cocoa, Marigold",
      price: "56.00",
      imageUrl: null,
      stock: 19,
      bestseller: 1,
    },
  ];

  for (const product of products) {
    await storage.createProduct(product);
  }

  console.log("Database seeded successfully!");
}

seed().catch(console.error);
