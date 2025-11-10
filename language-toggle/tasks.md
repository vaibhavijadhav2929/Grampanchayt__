# Implementation Plan

- [ ] 1. Create Language Context and Provider
  - Create `src/contexts/LanguageContext.jsx` with React Context
  - Implement language state management (default: 'mr')
  - Add localStorage persistence for language preference
  - Create `useLanguage` custom hook for easy access
  - Implement translation function `t(key)` that retrieves text from translation files
  - _Requirements: 1.1, 1.3, 1.4, 3.1, 3.3_

- [ ] 2. Create translation files structure
  - Create `src/translations/` directory
  - Create `src/translations/mr.json` with Marathi translations
  - Create `src/translations/en.json` with English translations
  - Organize translations by sections (nav, hero, about, schemes, team, contact, footer)
  - Ensure all translation keys match between mr.json and en.json files
  - _Requirements: 3.2, 3.4, 4.1, 4.2, 4.3, 4.4_

- [ ] 3. Add LanguageProvider to App component
  - Wrap App component with LanguageProvider in `src/App.jsx`
  - Ensure all child components have access to language context
  - Test that context is accessible throughout the app
  - _Requirements: 1.1, 3.1, 4.5_

- [ ] 4. Create Language Toggle Button component
  - Add language toggle button to `NavbarCompact.jsx`
  - Position button on the right side of navbar
  - Create two-option toggle: "मराठी" and "ENG"
  - Style active language with orange background
  - Style inactive language with gray/transparent background
  - Add smooth transition animations
  - Implement click handler to switch language
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 5.1, 5.2, 5.3, 5.4_

- [ ] 5. Make toggle button responsive
  - Adjust button size for mobile devices
  - Ensure minimum touch target size (44x44px)
  - Test layout on different screen sizes
  - Verify button doesn't break navbar layout
  - _Requirements: 2.5, 5.5_

- [ ] 6. Update NavbarCompact component with translations
  - Replace hardcoded navigation text with `t()` function calls
  - Update menu items: मुख्यपृष्ठ, माहिती, योजना, संपर्क, etc.
  - Test navigation in both languages
  - _Requirements: 4.1, 4.5_

- [ ] 7. Update HeroSlider component with translations
  - Replace hardcoded hero text with translation keys
  - Update titles, subtitles, and descriptions
  - Update button labels
  - Test hero section in both languages
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 8. Update AboutNew component with translations
  - Replace section title and statistics labels
  - Update text content paragraphs
  - Update vision and mission sections
  - Test about section in both languages
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 9. Update Schemes component with translations
  - Replace section title
  - Update scheme titles and descriptions
  - Update button labels
  - Test schemes section in both languages
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 10. Update Team component with translations
  - Replace section title
  - Update team member positions
  - Update button labels
  - Test team section in both languages
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 11. Update ContactPage with translations
  - Replace page title and form labels
  - Update form field placeholders
  - Update contact info labels
  - Update button text
  - Test contact page in both languages
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 12. Update Footer component with translations
  - Replace footer section titles
  - Update quick links text
  - Update contact information labels
  - Update copyright text
  - Test footer in both languages
  - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [x] 13. Update remaining pages with translations



  - Update SchemesPage component
  - Update GalleryPage component
  - Update TeamPage component
  - Update AboutPage component
  - Test all pages in both languages
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 14. Implement error handling and fallbacks
  - Add fallback to Marathi for missing translation keys
  - Handle localStorage errors gracefully
  - Add development mode warnings for missing keys
  - Test error scenarios
  - _Requirements: 3.5_

- [ ] 15. Test and validate complete implementation
  - Test language switching on all pages
  - Verify localStorage persistence works
  - Test language preference loads on page reload
  - Verify all text changes when switching languages
  - Check layout consistency in both languages
  - Test on mobile devices
  - Test on different browsers
  - Verify accessibility (keyboard navigation, screen readers)
  - _Requirements: 1.2, 1.3, 1.4, 4.1, 4.2, 4.3, 4.4, 4.5, 5.5_
