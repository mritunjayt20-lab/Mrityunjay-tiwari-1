# Birthday Website Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from premium digital greeting cards, romantic storytelling sites like Joy/Zola wedding platforms, and interactive personal portfolios. This is an emotion-driven, experience-focused design where visual appeal and heartfelt presentation are paramount.

## Core Design Elements

### A. Color Palette
**Romantic & Warm Scheme:**
- Primary (Light Mode): 340 75% 55% (soft rose/pink) - for accents and hearts
- Background (Light Mode): 20 40% 98% (warm cream)
- Text (Light Mode): 340 20% 20% (deep burgundy-brown)
- Accent: 15 80% 60% (coral/peach) - for interactive elements
- Success/Love: 350 70% 50% (deeper rose)

**Dark Mode (evening romance):**
- Background: 340 30% 8% (deep burgundy-black)
- Text: 20 15% 95% (soft cream)
- Primary remains vibrant for contrast

### B. Typography
**Font Families:**
- Headlines: 'Playfair Display' or 'Crimson Text' (serif, romantic, elegant)
- Body: 'Inter' or 'DM Sans' (clean, readable)
- Special Messages: 'Dancing Script' or 'Pacifico' (handwritten feel for love notes)

**Scale:**
- Hero Headline: text-6xl to text-8xl font-bold
- Section Headers: text-4xl to text-5xl font-semibold
- Body: text-lg leading-relaxed
- Captions: text-sm

### C. Layout System
**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm (p-8, mb-12, gap-6, py-20, etc.)

**Container Strategy:**
- Full-width sections with inner max-w-6xl for content
- Hero: Full viewport with centered content
- Photo gallery: max-w-7xl for wider presentation

### D. Component Library

**Navigation:**
- Minimal floating header with smooth navigation to sections
- Soft backdrop blur effect
- Heart icon logo or initials

**Hero Section (80-90vh):**
- Full-screen romantic entrance with soft gradient overlay
- Large animated headline with her name
- Animated floating hearts/particles on load
- Scroll indicator with gentle pulse animation
- Background: Romantic couple silhouette or soft bokeh lights

**Love Letter/Message Card:**
- Glassmorphic card design (backdrop-blur-md, subtle border)
- Handwritten font for personal message
- Soft shadow and rounded-3xl corners
- Expandable "Read More" for longer messages

**Photo Gallery/Memory Lane:**
- Masonry grid layout (2-3 columns on desktop, 1 on mobile)
- Polaroid-style frames with handwritten captions
- Hover effect: gentle scale and shadow increase
- Lazy loading with fade-in animations

**Timeline/Relationship Milestones:**
- Vertical timeline with alternating left/right content
- Heart icons as markers
- Dates with special moments
- Photos integrated into timeline cards

**Interactive Elements:**
- Confetti burst button or on-load celebration
- "Open Birthday Card" interactive reveal
- Background music player (subtle, bottom corner)
- Countdown showing days/months/years together

**Footer:**
- Personal sign-off message
- Date created
- Small heart animation
- Social media links (if she wants to share)

### E. Animations
**Purposeful Motion:**
- Confetti on page load (celebrate.js or similar)
- Gentle floating hearts in hero background
- Smooth scroll-triggered fade-ins for sections
- Photo gallery hover transforms
- Pulsing "Open Card" button
- Sparkle effect on hover over special elements

**Animation Timing:** ease-in-out, duration-300 to duration-500 for smoothness

## Images

**Hero Image:**
- Large romantic background image: Sunset, starry sky, fairy lights, or abstract bokeh hearts
- Soft gradient overlay (from transparent to primary color) for text readability
- Alternative: Use her favorite color as gradient background with floating particle effects

**Photo Gallery Images:**
- 6-12 photos of memories together
- Polaroid-style frames with white borders and shadow
- Captions describing each memory
- Mix of candid and special occasion photos

**Decorative Elements:**
- Heart icons throughout (using Heroicons or Font Awesome)
- Subtle pattern overlays (hearts, stars, or geometric)
- Soft bokeh or light particle effects

## Section Structure (5-7 sections)

1. **Hero Entrance** - Animated greeting with her name
2. **Love Letter Section** - Heartfelt birthday message
3. **Memory Gallery** - Photo collage of your time together
4. **Timeline** - Relationship milestones and special moments
5. **Birthday Wishes** - Special messages for the year ahead
6. **Interactive Card** - Clickable birthday card reveal
7. **Footer** - Loving sign-off with date

## Special Considerations
- Mobile-first responsive design
- Smooth scroll behavior between sections
- Optimize image loading for fast experience
- Optional background music (user-initiated)
- Shareable link for her to revisit anytime

**Design Philosophy:** Create an intimate, personalized digital experience that feels like unwrapping a thoughtful gift. Every element should evoke warmth, love, and celebration. Balance elegance with playfulness, and sophistication with heartfelt sincerity.