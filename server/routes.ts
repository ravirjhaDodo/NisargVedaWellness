import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { requireAdminAuth } from "./middleware/auth";
import {
  insertServiceSchema,
  insertProductSchema,
  insertBookingSchema,
  insertChatMessageSchema,
  insertTestimonialSchema,
} from "@shared/schema";
import OpenAI from "openai";

// Initialize OpenAI with proper error handling
let openai: OpenAI | null = null;
let openaiInitError: string | null = null;

try {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    openaiInitError = "OPENAI_API_KEY is not set";
    console.warn("⚠️  OpenAI API key not found. Chat functionality will be disabled.");
  } else {
    openai = new OpenAI({ apiKey });
    console.log("✓ OpenAI client initialized successfully");
  }
} catch (error) {
  openaiInitError = error instanceof Error ? error.message : "Unknown error";
  console.error("✗ Failed to initialize OpenAI client:", openaiInitError);
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Public services routes
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.get("/api/services/:id", async (req, res) => {
    try {
      const service = await storage.getService(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch service" });
    }
  });

  app.post("/api/services", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertServiceSchema.parse(req.body);
      const service = await storage.createService(validatedData);
      res.status(201).json(service);
    } catch (error) {
      res.status(400).json({ error: "Invalid service data" });
    }
  });

  app.patch("/api/services/:id", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertServiceSchema.partial().parse(req.body);
      const service = await storage.updateService(req.params.id, validatedData);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      res.status(400).json({ error: "Failed to update service" });
    }
  });

  app.delete("/api/services/:id", requireAdminAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteService(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Service not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete service" });
    }
  });

  // Products routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.patch("/api/products/:id", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(req.params.id, validatedData);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(400).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", requireAdminAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Bookings routes (admin-only access to all bookings)
  app.get("/api/bookings", requireAdminAuth, async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch booking" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      
      // Send notifications asynchronously (don't block the response)
      (async () => {
        try {
          const service = await storage.getService(booking.serviceId);
          if (!service) {
            console.error('✗ Service not found for booking notifications');
            return;
          }
          
          const notificationData = { booking, service };
          
          // Import notification functions dynamically to avoid startup errors
          const { sendBookingConfirmationToClient, sendBookingNotificationToBusiness, scheduleReminders } = await import('./lib/notifications');
          
          // Send immediate confirmations
          await Promise.all([
            sendBookingConfirmationToClient(notificationData),
            sendBookingNotificationToBusiness(notificationData),
          ]);
          
          // Schedule future reminders
          scheduleReminders(notificationData);
        } catch (notifError) {
          console.error('✗ Error sending booking notifications:', notifError);
        }
      })();
      
      res.status(201).json(booking);
    } catch (error) {
      res.status(400).json({ error: "Invalid booking data" });
    }
  });

  app.patch("/api/bookings/:id", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertBookingSchema.partial().parse(req.body);
      const booking = await storage.updateBooking(req.params.id, validatedData);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(400).json({ error: "Failed to update booking" });
    }
  });

  app.delete("/api/bookings/:id", requireAdminAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteBooking(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete booking" });
    }
  });

  // Chat routes
  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const messages = await storage.getChatMessages(req.params.sessionId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chat messages" });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId } = req.body;

      // Check if OpenAI is available
      if (!openai) {
        return res.status(503).json({ 
          error: "Chat service is temporarily unavailable",
          details: openaiInitError || "OpenAI not initialized"
        });
      }

      // Save user message
      await storage.createChatMessage({
        message,
        sender: "user",
        sessionId,
      });

      // Get chat history for context
      const chatHistory = await storage.getChatMessages(sessionId);

      // Create OpenAI chat completion
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a knowledgeable wellness assistant for NisargVEDA, a luxury Ayurvedic wellness and skincare brand. You help customers:
            - Learn about our services (Abhyanga Massage, Yoga & Meditation, Ayurvedic Consultation, Herbal Steam Therapy)
            - Discover our natural skincare products
            - Understand Ayurvedic principles and wellness practices
            - Book appointments and answer general questions
            
            Be warm, professional, and informative. Keep responses concise and helpful.`,
          },
          ...chatHistory.slice(-10).map((msg) => ({
            role: msg.sender === "user" ? "user" as const : "assistant" as const,
            content: msg.message,
          })),
        ],
      });

      const assistantMessage = completion.choices[0].message.content || "I'm here to help!";

      // Save assistant message
      const savedMessage = await storage.createChatMessage({
        message: assistantMessage,
        sender: "assistant",
        sessionId,
      });

      res.json(savedMessage);
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // Testimonials routes
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  app.get("/api/testimonials/:id", async (req, res) => {
    try {
      const testimonial = await storage.getTestimonial(req.params.id);
      if (!testimonial) {
        return res.status(404).json({ error: "Testimonial not found" });
      }
      res.json(testimonial);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch testimonial" });
    }
  });

  app.post("/api/testimonials", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.parse(req.body);
      const testimonial = await storage.createTestimonial(validatedData);
      res.status(201).json(testimonial);
    } catch (error) {
      res.status(400).json({ error: "Invalid testimonial data" });
    }
  });

  app.patch("/api/testimonials/:id", requireAdminAuth, async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.partial().parse(req.body);
      const testimonial = await storage.updateTestimonial(req.params.id, validatedData);
      if (!testimonial) {
        return res.status(404).json({ error: "Testimonial not found" });
      }
      res.json(testimonial);
    } catch (error) {
      res.status(400).json({ error: "Failed to update testimonial" });
    }
  });

  app.delete("/api/testimonials/:id", requireAdminAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteTestimonial(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Testimonial not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete testimonial" });
    }
  });

  // Admin seed endpoint - Protected route to populate database
  app.post("/api/admin/seed", requireAdminAuth, async (req, res) => {
    try {
      console.log("🌱 Starting database seed...");

      // Seed services
      const services = [
        {
          name: "Abhyanga Massage",
          description: "Traditional full-body Ayurvedic oil massage promoting deep relaxation and rejuvenation.",
          duration: "90 min",
          price: "180.00",
          imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop",
          category: "Massage",
        },
        {
          name: "Yoga & Meditation",
          description: "Personalized yoga sessions combined with guided meditation for holistic wellness.",
          duration: "60 min",
          price: "120.00",
          imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop",
          category: "Yoga",
        },
        {
          name: "Ayurvedic Consultation",
          description: "Comprehensive dosha analysis and personalized wellness plan with our practitioners.",
          duration: "45 min",
          price: "150.00",
          imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop",
          category: "Consultation",
        },
        {
          name: "Herbal Steam Therapy",
          description: "Detoxifying steam treatment infused with medicinal herbs for purification.",
          duration: "30 min",
          price: "85.00",
          imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop",
          category: "Therapy",
        },
      ];

      const createdServices = [];
      for (const service of services) {
        const created = await storage.createService(service);
        createdServices.push(created);
        console.log(`✓ Created service: ${service.name}`);
      }

      // Seed products
      const products = [
        {
          name: "Radiance Face Serum",
          description: "Luxurious face serum infused with turmeric and saffron for glowing skin",
          category: "Skincare",
          ingredients: "Turmeric, Saffron, Rose",
          price: "68.00",
          imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=600&fit=crop",
          stock: 24,
          bestseller: 1,
        },
        {
          name: "Ayurvedic Body Oil",
          description: "Nourishing body oil with sesame and jasmine for deep moisturization",
          category: "Body Care",
          ingredients: "Sesame, Jasmine, Sandalwood",
          price: "54.00",
          imageUrl: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&h=600&fit=crop",
          stock: 18,
          bestseller: 0,
        },
        {
          name: "Herbal Face Cream",
          description: "Rich face cream with aloe vera and neem for healthy, radiant skin",
          category: "Skincare",
          ingredients: "Aloe Vera, Neem, Ashwagandha",
          price: "72.00",
          imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=600&fit=crop",
          stock: 31,
          bestseller: 1,
        },
        {
          name: "Hair Growth Oil",
          description: "Ayurvedic hair oil with brahmi and bhringraj for stronger, healthier hair",
          category: "Hair Care",
          ingredients: "Brahmi, Bhringraj, Amla",
          price: "48.00",
          imageUrl: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&h=600&fit=crop",
          stock: 22,
          bestseller: 0,
        },
        {
          name: "Cleansing Balm",
          description: "Gentle cleansing balm with mint and aloe for fresh, clean skin",
          category: "Skincare",
          ingredients: "Mint, Aloe, Cucumber",
          price: "42.00",
          imageUrl: "https://images.unsplash.com/photo-1556228852-80f4c8a45a77?w=800&h=600&fit=crop",
          stock: 27,
          bestseller: 0,
        },
        {
          name: "Body Butter",
          description: "Ultra-rich body butter with shea and cocoa for silky smooth skin",
          category: "Body Care",
          ingredients: "Shea, Cocoa, Marigold",
          price: "56.00",
          imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=600&fit=crop",
          stock: 19,
          bestseller: 1,
        },
      ];

      const createdProducts = [];
      for (const product of products) {
        const created = await storage.createProduct(product);
        createdProducts.push(created);
        console.log(`✓ Created product: ${product.name}`);
      }

      console.log("✅ Database seeded successfully!");
      
      res.json({
        success: true,
        message: "Database seeded successfully",
        data: {
          services: createdServices.length,
          products: createdProducts.length,
        },
      });
    } catch (error) {
      console.error("❌ Seed error:", error);
      res.status(500).json({ 
        error: "Failed to seed database",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
