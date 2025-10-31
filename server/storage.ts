import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { eq, desc } from "drizzle-orm";
import ws from "ws";
import * as schema from "@shared/schema";
import {
  type Service,
  type InsertService,
  type Product,
  type InsertProduct,
  type Booking,
  type InsertBooking,
  type ChatMessage,
  type InsertChatMessage,
  type Testimonial,
  type InsertTestimonial,
} from "@shared/schema";

neonConfig.webSocketConstructor = ws;

export interface IStorage {
  // Services
  getServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;

  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking | undefined>;
  deleteBooking(id: string): Promise<boolean>;

  // Chat Messages
  getChatMessages(sessionId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;

  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  getTestimonial(id: string): Promise<Testimonial | undefined>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  private db;

  constructor() {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
    this.db = drizzle(pool, { schema });
  }

  // Services
  async getServices(): Promise<Service[]> {
    return this.db.select().from(schema.services);
  }

  async getService(id: string): Promise<Service | undefined> {
    const results = await this.db
      .select()
      .from(schema.services)
      .where(eq(schema.services.id, id));
    return results[0];
  }

  async createService(service: InsertService): Promise<Service> {
    const results = await this.db
      .insert(schema.services)
      .values(service)
      .returning();
    return results[0];
  }

  async updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined> {
    const results = await this.db
      .update(schema.services)
      .set(service)
      .where(eq(schema.services.id, id))
      .returning();
    return results[0];
  }

  async deleteService(id: string): Promise<boolean> {
    const results = await this.db
      .delete(schema.services)
      .where(eq(schema.services.id, id))
      .returning();
    return results.length > 0;
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return this.db.select().from(schema.products);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const results = await this.db
      .select()
      .from(schema.products)
      .where(eq(schema.products.id, id));
    return results[0];
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const results = await this.db
      .insert(schema.products)
      .values(product)
      .returning();
    return results[0];
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const results = await this.db
      .update(schema.products)
      .set(product)
      .where(eq(schema.products.id, id))
      .returning();
    return results[0];
  }

  async deleteProduct(id: string): Promise<boolean> {
    const results = await this.db
      .delete(schema.products)
      .where(eq(schema.products.id, id))
      .returning();
    return results.length > 0;
  }

  // Bookings
  async getBookings(): Promise<Booking[]> {
    return this.db
      .select()
      .from(schema.bookings)
      .orderBy(desc(schema.bookings.createdAt));
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    const results = await this.db
      .select()
      .from(schema.bookings)
      .where(eq(schema.bookings.id, id));
    return results[0];
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const results = await this.db
      .insert(schema.bookings)
      .values(booking)
      .returning();
    return results[0];
  }

  async updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking | undefined> {
    const results = await this.db
      .update(schema.bookings)
      .set(booking)
      .where(eq(schema.bookings.id, id))
      .returning();
    return results[0];
  }

  async deleteBooking(id: string): Promise<boolean> {
    const results = await this.db
      .delete(schema.bookings)
      .where(eq(schema.bookings.id, id))
      .returning();
    return results.length > 0;
  }

  // Chat Messages
  async getChatMessages(sessionId: string): Promise<ChatMessage[]> {
    return this.db
      .select()
      .from(schema.chatMessages)
      .where(eq(schema.chatMessages.sessionId, sessionId))
      .orderBy(schema.chatMessages.createdAt);
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const results = await this.db
      .insert(schema.chatMessages)
      .values(message)
      .returning();
    return results[0];
  }

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return this.db
      .select()
      .from(schema.testimonials)
      .orderBy(desc(schema.testimonials.createdAt));
  }

  async getTestimonial(id: string): Promise<Testimonial | undefined> {
    const results = await this.db
      .select()
      .from(schema.testimonials)
      .where(eq(schema.testimonials.id, id));
    return results[0];
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const results = await this.db
      .insert(schema.testimonials)
      .values(testimonial)
      .returning();
    return results[0];
  }

  async updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined> {
    const results = await this.db
      .update(schema.testimonials)
      .set(testimonial)
      .where(eq(schema.testimonials.id, id))
      .returning();
    return results[0];
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    const results = await this.db
      .delete(schema.testimonials)
      .where(eq(schema.testimonials.id, id))
      .returning();
    return results.length > 0;
  }
}

export const storage = new DbStorage();
