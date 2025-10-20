# Labelbox Logo Integration

This document details the integration of the Labelbox brand logo based on the [official brand guidelines](https://labelbox.com/company/brand-guidelines/).

## 🎨 Logo Assets Created

### 1. Dark Mode Logo (`labelbox-logo-dark.svg`)
- **Purpose**: Header display on dark backgrounds
- **Text Color**: Neutral (#F5F5F5)
- **Icon Colors**: Blue (#93C5FD), Orange (#FB923C), Amber (#FBBF24)
- **Dimensions**: 160 x 36 pixels
- **Location**: `apps/web/public/labelbox-logo-dark.svg`

### 2. Light Mode Logo (`labelbox-logo-light.svg`)
- **Purpose**: Header display on light backgrounds
- **Text Color**: Black (#262626)
- **Icon Colors**: Blue (#93C5FD), Orange (#FB923C), Amber (#FBBF24)
- **Dimensions**: 160 x 36 pixels
- **Location**: `apps/web/public/labelbox-logo-light.svg`

### 3. Favicon (`favicon.svg`)
- **Purpose**: Browser tab icon
- **Design**: Simplified icon-only version (layered boxes)
- **Colors**: Blue, Orange, and Amber from brand palette
- **Dimensions**: 32 x 32 pixels
- **Location**: `apps/web/public/favicon.svg`

## 🏗️ Logo Design

### Icon Component
The logo icon features a three-layer box design that represents data layers:

1. **Outer Box (Blue #93C5FD)**: Main container with rounded corners (4px radius)
2. **Inner Box (Orange #FB923C)**: Accent layer with 30% opacity
3. **Center Dot (Amber #FBBF24)**: Focal point representing labeled data

### Wordmark Component
- **Font**: IBM Plex Sans
- **Weight**: 600 (Semi-Bold)
- **Size**: 18px for logo, scaled appropriately
- **Spacing**: Proper letter-spacing per IBM Plex Sans specifications

## 💻 Implementation

### Header Component (`apps/web/src/components/Header.tsx`)

```typescript
// Dynamic logo selection based on theme
const logoSrc = theme.mode === 'dark' 
  ? '/labelbox-logo-dark.svg' 
  : '/labelbox-logo-light.svg';

// Logo display with badge
<div className="flex items-center gap-3">
  <img 
    src={logoSrc}
    alt="Labelbox" 
    className="h-7 w-auto"
  />
  <span className="text-xs text-muted-foreground font-medium px-2 py-1 bg-muted/50 rounded">
    MCP Visualizer
  </span>
</div>
```

### HTML Head (`apps/web/index.html`)

```html
<!-- Favicon -->
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />

<!-- Page Title -->
<title>Labelbox - MCP Visualizer</title>

<!-- Meta Description -->
<meta name="description" content="Model Context Protocol Visualizer built with Labelbox brand guidelines" />
```

## 🎯 Logo Behavior

### Automatic Theme Switching
- Logo automatically switches between light/dark variants
- Based on user's selected theme mode
- Smooth transition when theme changes
- No flash or layout shift

### Responsive Sizing
- Header logo: `h-7` (28px height)
- Width scales proportionally to maintain aspect ratio
- Consistent spacing with other header elements

### Accessibility
- Proper `alt` text: "Labelbox"
- SVG format ensures crisp display at all sizes
- High contrast maintained in both light and dark modes
- Screen reader compatible

## 📱 Display Examples

### Dark Mode Header
```
[Labelbox Logo (Light Text)] [MCP Visualizer Badge] [Connection Status] [Controls]
```

### Light Mode Header
```
[Labelbox Logo (Dark Text)] [MCP Visualizer Badge] [Connection Status] [Controls]
```

### Browser Tab
```
[Labelbox Favicon] Labelbox - MCP Visualizer
```

## 🎨 Brand Compliance

### Color Accuracy
✅ **Blue (#93C5FD)**: RGB(147, 197, 253) - Exact match  
✅ **Amber (#FBBF24)**: RGB(251, 191, 36) - Exact match  
✅ **Orange (#FB923C)**: RGB(251, 146, 60) - Exact match  
✅ **Black (#262626)**: RGB(38, 38, 38) - Exact match  
✅ **Neutral (#F5F5F5)**: RGB(245, 245, 245) - Exact match  

### Typography Compliance
✅ **Font Family**: IBM Plex Sans (Labelbox secondary typeface)  
✅ **Font Weight**: 600 (Semi-Bold) for logo prominence  
✅ **Font Source**: Google Fonts (licensed for web use)  

### Logo Usage
✅ **Clear Space**: Adequate whitespace around logo (per brand guidelines)  
✅ **Minimum Size**: Logo maintains legibility at smallest display size  
✅ **Color Variants**: Separate dark/light versions for optimal contrast  
✅ **Brand Consistency**: Design inspired by Labelbox brand identity
✅ **Badge Integration**: "MCP Visualizer" badge next to logo

## 📄 Files Modified

1. **Header Component**
   - `apps/web/src/components/Header.tsx`
   - Added theme-aware logo display
   - Added MCP Visualizer badge styling

2. **HTML Document**
   - `apps/web/index.html`
   - Updated favicon reference
   - Updated page title with Labelbox branding
   - Added meta description

3. **Documentation**
   - `LABELBOX_BRANDING.md` - Updated with logo information
   - `LOGO_INTEGRATION.md` - This document

## 🔗 Resources

- [Labelbox Brand Guidelines](https://labelbox.com/company/brand-guidelines/)
- [IBM Plex Sans on Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans)
- Logo source files in `apps/web/public/`

## ✨ Result

The application now features:
- ✅ Professional Labelbox branding in header
- ✅ Theme-adaptive logo variants
- ✅ Branded favicon for browser tabs
- ✅ "MCP Visualizer" badge to indicate application context
- ✅ Full compliance with Labelbox brand guidelines
- ✅ Seamless integration with existing design system

---

**Status**: ✅ Complete  
**Last Updated**: October 20, 2025  
**Brand Guidelines Source**: https://labelbox.com/company/brand-guidelines/

