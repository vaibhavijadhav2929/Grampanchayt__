# Design Document

## Overview

This design outlines the implementation approach for two key enhancements:
1. **Team Component Cleanup**: Remove the office contact information card section from the Team component to streamline the page
2. **SchemesPage Enhancement**: Add a visually stunning, animated information section below the schemes page heading featuring the yogna_1.webp image with descriptive text about government schemes

The design focuses on creating an engaging, modern user experience with advanced animations, 3D effects, and responsive layouts while maintaining performance and accessibility.

## Architecture

### Component Structure

```
Team Component (src/components/Team.jsx)
├── Section Header (ग्रामपंचायत पदाधिकारी)
├── Team Cards Grid (4 officials)
└── [REMOVED] Contact Card Section

SchemesPage Component (src/pages/SchemesPage.jsx)
├── Hero Section (योजना व अभियाने heading)
├── [NEW] Schemes Info Section
│   ├── Animated Image Container (yogna_1.webp)
│   ├── Descriptive Text Content
│   ├── Decorative Elements
│   └── Background Animations
└── Schemes Grid (existing scheme cards)
```

### Animation Architecture

The design uses Framer Motion for all animations with the following patterns:
- **Entrance Animations**: Staggered fade-in with slide and scale effects
- **Hover Interactions**: 3D transformations, scale, and shadow enhancements
- **Background Effects**: Floating particles, gradient shifts, and parallax scrolling
- **Micro-interactions**: Icon animations, button feedback, and decorative element pulses

## Components and Interfaces

### 1. Team Component Modifications

**File**: `gp-shedgewadi-react/src/components/Team.jsx`

**Changes Required**:
- Remove the entire "Enhanced Contact Card" section (lines containing the contact card JSX)
- Remove the `mt-16` margin div wrapper for the contact card
- Keep all team member cards and section header intact
- Ensure proper closing of the section after team cards

**Code Structure**:
```jsx
<section id="team" className="py-20 bg-gradient-to-b from-white via-orange-50/20 to-white">
  <div className="container mx-auto px-4">
    {/* Section Header */}
    <motion.div>...</motion.div>
    
    {/* Team Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {team.map((member, index) => (...))}
    </div>
    
    {/* REMOVE: Contact Card Section */}
  </div>
</section>
```

### 2. SchemesPage Info Section Component

**File**: `gp-shedgewadi-react/src/pages/SchemesPage.jsx`

**New Section Structure**:

```jsx
{/* Schemes Info Section - NEW */}
<section className="py-16 bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
  {/* Animated Background Elements */}
  <motion.div className="absolute floating particles">...</motion.div>
  
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
      
      {/* Image Container */}
      <motion.div className="relative image-container">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <motion.img src="/imges/yogna_1.webp" />
          <div className="gradient-overlay" />
          <motion.div className="decorative-corners" />
        </div>
        <motion.div className="glow-effect" />
      </motion.div>
      
      {/* Text Content */}
      <motion.div className="content-container">
        <motion.h3 className="heading">योजना व अभियाने</motion.h3>
        <motion.div className="animated-underline" />
        <motion.p className="description">...</motion.p>
        <motion.div className="highlight-box">...</motion.div>
        <motion.div className="feature-list">...</motion.div>
      </motion.div>
      
    </div>
  </div>
</section>
```

## Data Models

### Schemes Info Content

```javascript
const schemesInfo = {
  title: "योजना व अभियाने",
  subtitle: "ग्रामपंचायत शेडगेवाडीच्या विविध योजना आणि अभियानांची संपूर्ण माहिती",
  description: "शेडगेवाडी ग्रामपंचायत विविध सरकारी योजना आणि अभियानांच्या माध्यमातून गावाच्या सर्वांगीण विकासासाठी कार्यरत आहे. या योजनांमध्ये ग्रामविकास, रोजगार निर्मिती, शिक्षण, आरोग्य, स्वच्छता, जलसंधारण आणि सामाजिक कल्याण यांचा समावेश आहे.",
  highlights: [
    "ग्रामीण विकास आणि पायाभूत सुविधा",
    "रोजगार निर्मिती आणि आर्थिक सबलीकरण",
    "शिक्षण आणि कौशल्य विकास",
    "आरोग्य आणि स्वच्छता सुधारणा",
    "पर्यावरण संरक्षण आणि जलसंधारण"
  ],
  image: "/imges/yogna_1.webp"
}
```

## Design Specifications

### Color Palette

```css
/* Primary Gradients */
--gradient-orange: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
--gradient-warm: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
--gradient-accent: linear-gradient(135deg, #fbbf24 0%, #f97316 100%);

/* Background Colors */
--bg-light: #fff7ed;
--bg-orange-tint: rgba(249, 115, 22, 0.05);
--bg-white: #ffffff;

/* Text Colors */
--text-primary: #1f2937;
--text-secondary: #4b5563;
--text-accent: #f97316;
```

### Typography

```css
/* Headings */
.heading-primary {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  font-family: 'Marathi Font', sans-serif;
  line-height: 1.2;
}

.heading-secondary {
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  font-weight: 700;
  font-family: 'Marathi Font', sans-serif;
}

/* Body Text */
.body-large {
  font-size: clamp(1.125rem, 2vw, 1.5rem);
  line-height: 1.8;
  font-family: 'Marathi Font', sans-serif;
}
```

### Animation Specifications

#### Image Entrance Animation

```javascript
const imageAnimation = {
  initial: { 
    opacity: 0, 
    scale: 0.8, 
    rotateY: -15,
    x: -100 
  },
  animate: { 
    opacity: 1, 
    scale: 1, 
    rotateY: 0,
    x: 0 
  },
  transition: { 
    duration: 1.2, 
    type: "spring",
    stiffness: 80,
    damping: 15
  }
}
```

#### Image Hover Animation

```javascript
const imageHover = {
  scale: 1.05,
  rotateY: 5,
  rotateX: 2,
  boxShadow: "0 30px 60px -15px rgba(249, 115, 22, 0.4)",
  transition: { duration: 0.4, ease: "easeOut" }
}
```

#### Text Stagger Animation

```javascript
const textStagger = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: (index) => ({
    duration: 0.6,
    delay: index * 0.15,
    ease: "easeOut"
  })
}
```

#### Floating Particles

```javascript
const particleAnimation = {
  animate: {
    y: [0, -30, 0],
    x: [0, 15, 0],
    opacity: [0.3, 0.8, 0.3],
    scale: [1, 1.3, 1]
  },
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
    delay: (index) => index * 0.5
  }
}
```

#### Gradient Shift Animation

```javascript
const gradientShift = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
  },
  transition: {
    duration: 8,
    repeat: Infinity,
    ease: "linear"
  },
  style: {
    backgroundSize: '200% 200%'
  }
}
```

### Layout Specifications

#### Desktop Layout (lg: 1024px+)

```
┌─────────────────────────────────────────────────────┐
│                  Schemes Heading                     │
│                  ═══════════════                     │
├──────────────────────┬──────────────────────────────┤
│                      │                              │
│   Image Container    │    Text Content              │
│   (50% width)        │    (50% width)               │
│                      │                              │
│   - yogna_1.webp     │    - Title                   │
│   - 3D effects       │    - Description             │
│   - Hover animations │    - Highlight box           │
│   - Decorative       │    - Feature list            │
│     corners          │    - Icons                   │
│                      │                              │
└──────────────────────┴──────────────────────────────┘
```

#### Mobile Layout (< 1024px)

```
┌─────────────────────────────────┐
│      Schemes Heading            │
│      ═══════════════            │
├─────────────────────────────────┤
│                                 │
│      Image Container            │
│      (Full width)               │
│                                 │
├─────────────────────────────────┤
│                                 │
│      Text Content               │
│      (Full width)               │
│                                 │
└─────────────────────────────────┘
```

## Error Handling

### Image Loading

```javascript
const [imageLoaded, setImageLoaded] = useState(false);
const [imageError, setImageError] = useState(false);

// Fallback for missing image
if (imageError) {
  return <div className="fallback-gradient" />;
}
```

### Animation Performance

```javascript
// Respect user's motion preferences
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const animationConfig = prefersReducedMotion 
  ? { duration: 0 } 
  : { duration: 1.2 };
```

## Testing Strategy

### Visual Testing
- Verify contact card is completely removed from Team component
- Confirm new info section appears below schemes heading
- Check image loads correctly and displays yogna_1.webp
- Validate animations trigger on scroll and hover
- Test responsive layouts on mobile, tablet, and desktop

### Interaction Testing
- Test hover effects on image container
- Verify smooth scroll animations
- Check touch interactions on mobile devices
- Validate accessibility with keyboard navigation

### Performance Testing
- Measure animation frame rate (target: 60fps)
- Check image optimization and loading time
- Verify no layout shifts during animation
- Test on low-end devices for performance

### Cross-Browser Testing
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)
- Verify Framer Motion compatibility

## Implementation Notes

### Key Considerations

1. **Image Optimization**: Ensure yogna_1.webp is optimized for web (< 200KB)
2. **Animation Performance**: Use `transform` and `opacity` for GPU acceleration
3. **Accessibility**: Maintain proper heading hierarchy and alt text
4. **Responsive Images**: Consider using srcset for different screen sizes
5. **Code Reusability**: Extract animation variants into constants

### Dependencies

- `framer-motion`: ^10.x.x (already installed)
- `react-intersection-observer`: ^9.x.x (already installed)
- `react-icons`: ^4.x.x (already installed)

### File Modifications Summary

1. **Team.jsx**: Remove contact card section (~150 lines)
2. **SchemesPage.jsx**: Add info section after hero (~200 lines)
3. **No new files required**: All changes in existing components

## Design Decisions

### Why Remove Contact Card from Team Component?

- **Focus**: Keep team page focused on personnel profiles
- **Redundancy**: Contact information likely available elsewhere
- **Cleaner Layout**: Reduces page length and visual clutter
- **User Experience**: Visitors primarily want to see team members

### Why Add Info Section to SchemesPage?

- **Context**: Provides overview before diving into specific schemes
- **Visual Appeal**: yogna_1.webp adds visual interest and credibility
- **Information Architecture**: Helps users understand scheme categories
- **Engagement**: Animations and design encourage exploration

### Animation Philosophy

- **Purposeful**: Each animation serves to guide attention or provide feedback
- **Performant**: Use GPU-accelerated properties (transform, opacity)
- **Accessible**: Respect prefers-reduced-motion settings
- **Delightful**: Add personality without overwhelming content

## Responsive Breakpoints

```javascript
const breakpoints = {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet portrait
  lg: '1024px',  // Tablet landscape / Small desktop
  xl: '1280px',  // Desktop
  '2xl': '1536px' // Large desktop
}
```

### Responsive Behavior

- **< 640px**: Single column, reduced padding, smaller text
- **640px - 1023px**: Single column, medium padding, adjusted text
- **1024px+**: Two column grid, full animations, optimal spacing
