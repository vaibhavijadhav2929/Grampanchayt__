# Design Document - Language Toggle Feature

## Overview

This document outlines the technical design for implementing a bilingual (Marathi/English) language toggle feature for the Gram Panchayat Shedgewadi website. The solution uses React Context API for state management and provides a seamless user experience for switching between languages.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     App Component                        │
│  ┌───────────────────────────────────────────────────┐  │
│  │         LanguageProvider (Context)                │  │
│  │  - Current Language State (mr/en)                 │  │
│  │  - Toggle Language Function                       │  │
│  │  - Translation Function                           │  │
│  └───────────────────────────────────────────────────┘  │
│                          │                               │
│         ┌────────────────┼────────────────┐             │
│         │                │                │             │
│    ┌────▼────┐     ┌────▼────┐     ┌────▼────┐        │
│    │ Navbar  │     │  Pages  │     │ Footer  │        │
│    │ Toggle  │     │Components│     │         │        │
│    └─────────┘     └─────────┘     └─────────┘        │
└─────────────────────────────────────────────────────────┘
                          │
                ┌─────────┴─────────┐
                │                   │
         ┌──────▼──────┐    ┌──────▼──────┐
         │ translations│    │ localStorage│
         │   /mr.json  │    │  language   │
         │   /en.json  │    │  preference │
         └─────────────┘    └─────────────┘
```

## Components and Interfaces

### 1. Language Context (`src/contexts/LanguageContext.jsx`)

**Purpose:** Manages global language state and provides translation functionality

**Interface:**
```javascript
{
  language: 'mr' | 'en',
  setLanguage: (lang: 'mr' | 'en') => void,
  t: (key: string) => string
}
```

**Key Features:**
- Stores current language in state
- Persists language preference to localStorage
- Loads language preference on mount
- Provides translation function `t(key)`
- Wraps entire application

### 2. Language Toggle Button (`LanguageToggle` component in NavbarCompact)

**Purpose:** UI component for switching languages

**Design:**
```
┌─────────────────────────┐
│  [मराठी]  │  [ ENG ]   │  ← Toggle Button
└─────────────────────────┘
     ↑            ↑
   Active      Inactive
  (Orange)     (Gray)
```

**Features:**
- Small, compact design
- Positioned on right side of navbar
- Active language highlighted with orange background
- Smooth transition animations
- Responsive on mobile

### 3. Translation Files

**Structure:**
```
src/
  translations/
    mr.json  (Marathi translations)
    en.json  (English translations)
```

**Format:**
```json
{
  "nav": {
    "home": "मुख्यपृष्ठ",
    "about": "माहिती",
    "schemes": "योजना",
    ...
  },
  "hero": {
    "title": "ग्रामपंचायत शेडगेवाडी",
    ...
  },
  ...
}
```

## Data Models

### Language State
```typescript
interface LanguageState {
  language: 'mr' | 'en';
  translations: Record<string, any>;
}
```

### Translation Structure
```typescript
interface Translations {
  nav: NavigationTranslations;
  hero: HeroTranslations;
  about: AboutTranslations;
  schemes: SchemesTranslations;
  team: TeamTranslations;
  contact: ContactTranslations;
  footer: FooterTranslations;
}
```

## Implementation Details

### Phase 1: Context Setup
1. Create `LanguageContext.jsx` with React Context
2. Implement language state management
3. Add localStorage persistence
4. Create `useLanguage` custom hook

### Phase 2: Translation Files
1. Create `translations/mr.json` with all Marathi text
2. Create `translations/en.json` with English translations
3. Organize translations by component/section
4. Ensure all keys match between files

### Phase 3: Toggle Button
1. Add toggle button to NavbarCompact component
2. Style with Tailwind CSS (orange theme)
3. Add animations and transitions
4. Make responsive for mobile

### Phase 4: Component Updates
1. Update all components to use `t()` function
2. Replace hardcoded text with translation keys
3. Test language switching on all pages
4. Verify layout consistency

## Error Handling

### Missing Translation Keys
- Fallback to Marathi text
- Log warning in development mode
- Display key name in brackets [key.name]

### localStorage Errors
- Catch and handle localStorage access errors
- Default to Marathi if preference can't be loaded
- Continue functioning without persistence

### Invalid Language Code
- Validate language code before setting
- Default to 'mr' for invalid codes
- Log error for debugging

## Testing Strategy

### Unit Tests
- Test LanguageContext state management
- Test translation function with various keys
- Test localStorage persistence
- Test fallback behavior

### Integration Tests
- Test language switching across pages
- Test persistence after page reload
- Test all components render correctly in both languages
- Test responsive behavior on mobile

### Manual Testing
- Verify all text changes when switching languages
- Check layout doesn't break with longer/shorter text
- Test on different browsers
- Test on mobile devices

## Performance Considerations

1. **Translation Loading:** Load translations once on app mount
2. **Memoization:** Use React.memo for components that don't need re-render
3. **Lazy Loading:** Consider lazy loading translation files if they become large
4. **Bundle Size:** Keep translation files reasonable size

## Accessibility

1. **ARIA Labels:** Add aria-label to language toggle button
2. **Keyboard Navigation:** Ensure toggle works with keyboard
3. **Screen Readers:** Announce language change to screen readers
4. **Focus Management:** Maintain focus after language switch

## Mobile Responsiveness

1. **Toggle Button:** Smaller size on mobile (text-sm)
2. **Touch Targets:** Minimum 44x44px touch area
3. **Layout:** Ensure toggle doesn't break navbar layout
4. **Animations:** Smooth on mobile devices

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- localStorage support required
- Fallback for browsers without localStorage
- CSS Grid and Flexbox support

## Future Enhancements

1. Add more languages (Hindi, English variants)
2. Auto-detect browser language
3. Translation management dashboard
4. Crowdsourced translations
5. RTL language support
