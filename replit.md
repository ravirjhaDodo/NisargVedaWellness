# NisargVEDA - Luxury Ayurvedic Wellness Website

## Business Information
- **Location**: 34252 Pinnacles Dr, Union City, CA 94587
- **Email**: jonajha@nisargveda.com, jonajha@gmail.com
- **Phone**: +1 650 7221748
- **Hours**: Mon-Sat 9am-8pm, Sun 10am-6pm

## Overview
NisargVEDA is a full-stack luxury wellness and skincare brand website featuring ancient Ayurvedic principles combined with modern luxury. The website provides:
- Elegant landing page with video hero and services/products showcase
- Full booking system for wellness treatments
- AI-powered chat assistant for customer support
- Product catalog with filtering
- Admin dashboard for managing bookings, products, and services

## Tech Stack
- **Frontend**: React + TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon) via Drizzle ORM
- **AI**: OpenAI GPT-4o-mini for chat assistant
- **SMS**: Twilio for booking confirmations and reminders
- **Deployment**: Replit

## Project Structure
```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components (Home, Admin, AdminLogin)
│   │   └── lib/            # Utilities and query client
├── server/                 # Backend Express server
│   ├── routes.ts           # API route handlers
│   ├── storage.ts          # Database access layer
│   └── middleware/         # Authentication middleware
├── shared/                 # Shared types and schemas
│   └── schema.ts           # Drizzle database schema
└── attached_assets/        # Generated product and service images
```

## Recent Changes (October 31, 2025)
- **SMS Notifications via Twilio (Latest)**:
  - Integrated Twilio for automated booking confirmations and reminders
  - Client receives immediate SMS confirmation upon booking
  - Business receives SMS notification with all booking details
  - Automated reminders: 24 hours before (if >24hrs away) and 3 hours before appointment
  - All notifications sent asynchronously without blocking booking flow
  
- **Business Contact Information Updated**:
  - Location: 34252 Pinnacles Dr, Union City, CA 94587
  - Phone: +1 650 7221748
  - Email: jonajha@nisargveda.com, jonajha@gmail.com
  - Admin link added to footer for easy access

- **Testimonials Feature**:
  - Added client testimonials section to home page with optional images, ratings, and testimonial text
  - Implemented full CRUD operations for testimonials in admin dashboard
  - Created testimonials database table with proper schema
  - Built TestimonialManagementDialog for admin content management
  - Testimonials display on home page with client avatar fallbacks and star ratings

## Previous Changes (October 30, 2025)
- Implemented full database schema for services, products, bookings, and chat messages
- Built complete backend API with input validation using Zod schemas
- Integrated OpenAI API for AI-powered chat assistant with graceful error handling
- Connected frontend to real backend APIs (replaced all mock data)
- Added admin authentication using API key middleware (no hardcoded fallbacks)
- Implemented admin dashboard with booking management
- Created booking system with create and status update functionality
- Applied luxury design system with green, gold, and beige color palette
- **Production Readiness**:
  - Added comprehensive startup error handling and logging
  - Implemented graceful degradation for missing OpenAI API key
  - Enhanced environment variable validation on startup
  - Fixed header menu visibility with white text on dark hero background
  - Secured admin authentication (ADMIN_API_KEY required, no defaults)

## Features

### Public Website
1. **Hero Section**: Full-screen video background with tagline "Ancient Veda. Modern Wellness."
2. **Services**: Display of 4 wellness services (Abhyanga Massage, Yoga, Consultation, Steam Therapy)
3. **Products**: Product catalog with category filtering for skincare, body care, and hair care
4. **Testimonials**: Client stories section with ratings, testimonial text, and optional client images
5. **About**: Brand philosophy and values section
6. **Contact**: Contact form and business information (updated with actual location and phone)
7. **Booking System**: 3-step booking flow with automated SMS confirmations and reminders
   - Immediate confirmation SMS to client
   - Business notification SMS with booking details
   - 24-hour reminder (if booking >24hrs away)
   - 3-hour reminder before appointment
8. **AI Chat Widget**: Floating chat assistant powered by OpenAI

### Admin Dashboard
- **Authentication**: Protected with API key (stored in localStorage)
- **Bookings Management**: View, confirm, cancel, and delete bookings
- **Products Management**: Full CRUD for products (add, edit, delete with images and pricing)
- **Services Management**: Full CRUD for services (add, edit, delete with images and pricing)
- **Testimonials Management**: Full CRUD for client testimonials (add, edit, delete with ratings and images)
- **Statistics**: Dashboard showing total bookings, products, clients, and revenue

## Database Schema

### Services Table
- id (UUID primary key)
- name, description, duration, price
- imageUrl, category

### Products Table
- id (UUID primary key)
- name, description, category, ingredients
- price, stock, bestseller flag
- imageUrl

### Bookings Table
- id (UUID primary key)
- serviceId (foreign key to services)
- clientName, clientEmail, clientPhone
- date, time, status
- createdAt timestamp

### Chat Messages Table
- id (UUID primary key)
- message, sender (user/assistant)
- sessionId (for grouping conversations)
- createdAt timestamp

### Testimonials Table
- id (UUID primary key)
- clientName, clientImage (optional), testimonial, rating
- createdAt timestamp

## API Endpoints

### Public Endpoints
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get service by ID
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/testimonials` - List all testimonials
- `GET /api/testimonials/:id` - Get testimonial by ID
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/chat` - Send chat message and get AI response
- `GET /api/chat/:sessionId` - Get chat history

### Admin Endpoints (require x-admin-key header)
- `POST /api/services` - Create service
- `PATCH /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service
- `POST /api/products` - Create product
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/testimonials` - Create testimonial
- `PATCH /api/testimonials/:id` - Update testimonial
- `DELETE /api/testimonials/:id` - Delete testimonial
- `GET /api/bookings` - List all bookings
- `PATCH /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Delete booking

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (Neon)
- `OPENAI_API_KEY` - OpenAI API key for chat assistant
- `ADMIN_API_KEY` - Admin authentication key (stored in Replit Secrets)
- Twilio credentials managed via Replit Connectors (automatic via integration)

## Admin Access
1. Navigate to `/admin/login`
2. Enter the admin API key from your Replit Secrets (ADMIN_API_KEY)
3. Access admin dashboard at `/admin`

## Design System
- **Colors**: Green (primary #145 42% 28%), Gold accents, Beige backgrounds
- **Typography**: Cormorant Garamond (serif headings), Inter (body), Cinzel (accents)
- **Components**: Shadcn UI components with luxury aesthetics
- **Animations**: Subtle hover elevations, smooth transitions

## User Preferences
- Luxury Ayurvedic brand aesthetic
- Natural, calming color palette
- Modern interface with traditional elements
- Fully responsive mobile and desktop design

## Development Commands
```bash
npm run dev          # Start development server
npm run db:push      # Push database schema changes
npx tsx server/seed.ts  # Seed database with sample data
```

## Sample Data
The database is pre-seeded with:
- 4 wellness services (massage, yoga, consultation, steam therapy)
- 6 herbal skincare products
- Product images generated using AI

## Security Notes
- Admin routes protected with API key authentication (ADMIN_API_KEY stored in Replit Secrets)
- All PATCH/POST endpoints validate input using Zod schemas
- Database queries use parameterized queries via Drizzle ORM
- Chat messages stored per session for context
- No hardcoded admin keys in code - must use environment variable

## Production Readiness Notes
- All features tested with automated end-to-end playwright tests
- Admin authentication verified with proper x-admin-key header handling
- Form validation working correctly with react-hook-form and Zod
- Database CRUD operations tested and confirmed working
- Star rating display properly renders with correct color classes (4 yellow + 1 gray = 4 stars)

## Future Enhancements
- User accounts with booking history
- Payment integration (Stripe)
- Email notifications for bookings
- Customer reviews and testimonials
- Advanced inventory management
- Booking cancellation/rescheduling flow for customers