# NisargVEDA Design Guidelines

## Design Approach
**Reference-Based Luxury Wellness:** Drawing inspiration from premium Ayurvedic brands like Aveda, Forest Essentials, and Kama Ayurveda. The design prioritizes sophistication, natural elegance, and visual storytelling that conveys both ancient wisdom and modern luxury.

## Typography System

**Font Families:**
- Primary (Headings): Cormorant Garamond (serif) - elegant, refined, luxury feel
- Secondary (Body): Inter - clean, modern readability
- Accent (Taglines): Cinzel - sophisticated, ancient-inspired

**Hierarchy:**
- Hero Headline: 4xl to 6xl, font-weight 300 (light, ethereal)
- Section Headlines: 3xl to 4xl, font-weight 400
- Product/Service Titles: xl to 2xl, font-weight 500
- Body Text: base to lg, font-weight 400, generous line-height (1.7)
- Taglines: lg italic, letter-spacing wide

## Layout System

**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-20 desktop, py-12 mobile
- Container max-width: max-w-7xl with px-6
- Content max-width: max-w-4xl for text-heavy sections
- Card spacing: gap-8 desktop, gap-6 mobile

## Landing Page Structure

**1. Hero Section (90vh)**
- Full-width video background (nature, herbs, spa environment)
- Centered overlay with subtle gradient backdrop for text legibility
- Tagline "Ancient Veda. Modern Wellness." positioned prominently
- Primary CTA button with blurred background backdrop
- Scroll indicator at bottom

**2. Brand Story Section**
- Two-column layout (60/40 split)
- Left: Elegant narrative text with drop cap first letter
- Right: High-quality lifestyle imagery (hands holding herbs, natural ingredients)
- Ambient background pattern (subtle botanical illustrations)

**3. Featured Services Showcase**
- Three-column grid (desktop), single column (mobile)
- Each service card includes:
  - Large atmospheric image (spa treatments, yoga, consultation)
  - Service name with decorative divider
  - Brief description (2-3 lines)
  - Duration and subtle price indication
  - "Learn More" link
- Staggered card entrance on scroll

**4. Product Collection Grid**
- Four-column masonry-style grid (desktop: 4, tablet: 2, mobile: 1)
- Product cards with:
  - Square product photography with subtle shadow
  - Product name
  - Key ingredient highlights
  - Price with elegant typography
  - Quick view hover state
- Category filter tabs above grid

**5. Philosophy/Values Section**
- Full-width split design
- Left half: Large impactful image (Ayurvedic elements, nature)
- Right half: Content with icon-text pairs
  - Natural ingredients icon + description
  - Sustainability icon + description
  - Heritage icon + description
  - Each with ample spacing

**6. Video Testimonials/Experience**
- Embedded video player (YouTube or self-hosted)
- Minimal controls with custom styling
- Quote overlay or caption below

**7. Booking Preview Section**
- Calendar visualization preview
- "Schedule Your Wellness Journey" headline
- Two-column layout showing service options + calendar snippet
- Prominent booking CTA

**8. Contact & Location**
- Two-column layout
- Left: Contact form with refined input styling
- Right: Business hours, address, phone
- Embedded map option
- Newsletter signup integrated

**9. Footer**
- Three-column layout
- Column 1: Brand logo + mission statement excerpt
- Column 2: Quick links (Services, Products, About, Booking)
- Column 3: Contact info + social media icons
- Bottom bar: Copyright, privacy policy, terms

## Component Library

**Navigation:**
- Sticky transparent header, becomes solid on scroll
- Logo left, navigation links center, "Book Now" CTA right
- Mobile: Hamburger menu with slide-in panel
- Spacing between links: space-x-8

**Cards (Products/Services):**
- Rounded corners (rounded-lg)
- Subtle elevation (shadow-md on hover: shadow-xl)
- Image aspect ratio 1:1 for products, 4:3 for services
- Padding: p-6
- Smooth transitions on all interactive states

**Buttons:**
- Primary: Rounded-full, px-8 py-4, font-medium
- Secondary: Outlined variant with 2px border
- Ghost: Text only with underline on hover
- All buttons: transition-all duration-300

**Forms:**
- Input fields: border-2, rounded-md, px-4 py-3
- Focus states with ring effect
- Floating labels for elegance
- Generous spacing between fields (space-y-6)

**AI Chatbot Widget:**
- Fixed position bottom-right
- Circular trigger button (w-16 h-16)
- Expands to chat panel (w-96 h-[500px])
- Smooth slide-up animation
- Blurred backdrop when open

**Admin Dashboard:**
- Sidebar navigation (w-64)
- Main content area with cards for metrics
- Data tables with refined styling
- Action buttons consistently placed

**Booking Interface:**
- Step indicator at top (3 steps: Service → Date/Time → Confirm)
- Calendar with large date cells
- Time slot selection as elegant buttons
- Summary sidebar showing selection

## Images

**Hero:** Full-width video background featuring serene nature scenes (flowing water, lush greenery, hands holding natural herbs). Overlay ensures text readability.

**Brand Story:** Lifestyle photography showing hands with herbal products, natural ingredient close-ups, spa ambiance.

**Services:** Atmospheric spa treatment images - massage tables with flower petals, yoga poses in natural light, consultation spaces with plants.

**Products:** Clean, professional product photography on neutral backgrounds with soft shadows. Consistent lighting and angles.

**Philosophy:** Ayurvedic elements (herbs, oils in glass bottles), sustainable farming imagery, traditional preparation methods.

**About Page:** Team photos in wellness environment, sourcing imagery showing farms/gardens, certification/award visuals.

## Animations

**Strategic Use Only:**
- Subtle parallax on hero video overlay
- Fade-up on scroll for section reveals (once)
- Smooth card hover elevations
- Calendar date selection feedback
- Chatbot widget entrance/exit

## Accessibility

- Minimum text contrast 4.5:1
- Focus indicators on all interactive elements (ring-2 with offset)
- Keyboard navigation throughout
- ARIA labels on icons and interactive elements
- Form validation with clear error messages
- Alt text for all imagery

## Special Considerations

**Video Integration:** Autoplay hero video muted with fallback image. Embedded videos have custom play button overlay matching brand aesthetics.

**Mobile Optimization:** Touch-friendly targets (min 44px), simplified navigation, stacked layouts, optimized image loading.

**Performance:** Lazy load images below fold, optimize video codec, minimize animation performance impact.