# Implementation Plan

- [x] 1. Remove contact card section from Team component


  - Remove the entire "Enhanced Contact Card" motion.div section from Team.jsx
  - Remove the animated background blobs within the contact card
  - Remove the phone and email button components
  - Remove the icon circle and title elements
  - Ensure proper closing of the main section after team cards grid
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_



- [x] 2. Create schemes info section data and content

  - Define schemesInfo object with title, subtitle, description, and highlights array
  - Add Marathi text content describing government schemes and initiatives
  - Create feature list array with 5 key scheme categories

  - Define color gradients and styling constants for the section
  - _Requirements: 2.1, 2.2, 2.3, 3.1, 3.2_


- [ ] 3. Implement animated image container for yogna_1.webp
  - Create motion.div wrapper with 3D perspective transformations
  - Add initial animation with scale, opacity, rotateY, and x-axis movement
  - Implement hover effects with scale, rotation, and enhanced shadows
  - Add rounded corners, overflow hidden, and shadow styling
  - Create gradient overlay div with animated opacity on hover

  - Add decorative corner elements with pulsing animations
  - Implement floating glow effect background with animated scale
  - _Requirements: 2.1, 2.2, 2.4, 4.1, 4.2, 4.3_


- [ ] 4. Build text content section with animations
  - Create motion.div container for text content with staggered animations
  - Add animated heading with gradient text and fade-in effect
  - Implement animated underline with gradient colors and scale animation
  - Add description paragraph with slide-up and fade-in animation

  - Create highlight box with gradient background and border accents
  - Build feature list with icon decorations and staggered entrance
  - Add proper Marathi font styling and responsive typography

  - _Requirements: 2.3, 3.1, 3.2, 3.3, 4.1_

- [ ] 5. Add background animations and decorative elements
  - Create floating particle animations with random positioning
  - Implement animated background pattern with gradient shifts

  - Add parallax effect on scroll for background elements
  - Create corner decorations with rotation and pulse animations
  - Implement gradient position animation for dynamic color shifts

  - Add animated blobs in background with scale and movement
  - _Requirements: 2.3, 3.3, 4.1, 4.2, 4.4, 4.5_

- [ ] 6. Implement responsive layout and grid system
  - Create two-column grid layout for desktop (lg:grid-cols-2)

  - Implement single column stack for mobile and tablet
  - Add responsive padding and spacing adjustments
  - Configure responsive font sizes with clamp()

  - Adjust image aspect ratio and sizing for different screens
  - Ensure proper gap spacing between image and text
  - _Requirements: 5.1, 5.2, 5.3_

- [ ] 7. Add accessibility and performance optimizations
  - Implement prefers-reduced-motion media query check

  - Add conditional animation configuration based on user preference
  - Include proper alt text for yogna_1.webp image
  - Ensure keyboard navigation support for interactive elements
  - Add loading state for image with fallback gradient
  - Optimize animation performance with GPU-accelerated properties

  - Implement intersection observer for scroll-triggered animations
  - _Requirements: 5.3, 5.4, 5.5_



- [ ] 8. Position new section in SchemesPage component structure
  - Insert new info section after hero section and before schemes grid
  - Add proper section wrapper with background gradient


  - Ensure container max-width and centering
  - Add relative positioning for absolute background elements
  - Configure overflow hidden for contained animations
  - Add proper vertical spacing (py-16) between sections
  - _Requirements: 2.1, 2.2, 3.1_

- [ ] 9. Test and validate all changes
  - Verify contact card is completely removed from Team component
  - Confirm yogna_1.webp image loads and displays correctly
  - Test all animations trigger properly on scroll and hover
  - Validate responsive layouts on mobile, tablet, and desktop
  - Check performance with 60fps animation frame rate
  - Test accessibility with keyboard navigation and screen readers
  - Verify cross-browser compatibility (Chrome, Firefox, Safari, Edge)
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 5.1, 5.2, 5.3, 5.4, 5.5_
