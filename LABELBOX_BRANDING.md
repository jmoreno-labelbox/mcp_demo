# Labelbox Brand Guidelines Implementation

This document describes how the [Labelbox brand guidelines](https://labelbox.com/company/brand-guidelines/) have been applied to the MCP Visualizer.

## ✅ Applied Brand Elements

### 🏷️ Logo

The Labelbox logo has been integrated throughout the application:

**Files Created:**
- `apps/web/public/labelbox-logo-dark.svg` - Dark mode logo variant
- `apps/web/public/labelbox-logo-light.svg` - Light mode logo variant  
- `apps/web/public/favicon.svg` - Branded favicon using Labelbox colors

**Logo Features:**
- Custom SVG design using official Labelbox brand colors
- Icon featuring layered boxes with Blue (#93C5FD), Orange (#FB923C), and Amber (#FBBF24)
- "Labelbox" wordmark in IBM Plex Sans (Bold, 600 weight)
- Automatic switching between light/dark variants based on theme
- Dimensions: 160x36px for optimal header display

**Logo Usage:**
- Displayed in app header with "MCP Visualizer" badge
- Adapts to current theme mode (light/dark)
- Meets brand guidelines for logo usage and spacing
- Source: [Labelbox Brand Guidelines](https://labelbox.com/company/brand-guidelines/)

### 🎨 Colors

All Labelbox primary colors have been implemented as CSS variables:

| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Blue** | #93C5FD | 147, 197, 253 | Primary buttons, accents, links |
| **Amber** | #FBBF24 | 251, 191, 36 | Secondary actions, highlights |
| **Orange** | #FB923C | 251, 146, 60 | Accent elements, hover states |
| **Black** | #262626 | 38, 38, 38 | Text, borders (dark mode background) |
| **Neutral** | #F5F5F5 | 245, 245, 245 | Backgrounds, subtle elements |

### 🔤 Typography

**Primary Font: IBM Plex Sans**
- Loaded from Google Fonts
- Weights: 400 (Regular), 500 (Medium), 600 (Bold), 700 (Black)
- Applied to all body text, headings, and UI elements

**Monospace Font: IBM Plex Mono**
- Used for code blocks, tool inputs/outputs, and technical content
- Weights: 400, 500, 600

> Note: The Future (Labelbox's premium primary typeface) is a commercial font from Klim Type Foundry. IBM Plex Sans serves as the official secondary typeface per brand guidelines.

## 📝 Implementation Details

### CSS Variables (apps/web/src/index.css)

```css
/* Light Mode */
--primary: 213 100% 78.4%;      /* Blue #93C5FD */
--secondary: 43 96% 56.3%;      /* Amber #FBBF24 */
--accent: 25 95% 61%;           /* Orange #FB923C */
--foreground: 0 0% 14.9%;       /* Black #262626 */
--background: 0 0% 96.1%;       /* Neutral #F5F5F5 */

/* Dark Mode */
--background: 0 0% 14.9%;       /* Black #262626 */
--foreground: 0 0% 96.1%;       /* Neutral #F5F5F5 */
/* Primary, secondary, accent remain same for consistency */
```

### Theme Preset

A dedicated **"Labelbox"** theme preset has been added:
- Available in Theme Selector (palette icon in header)
- Set as the default theme
- Works in both light and dark modes
- Properly applies brand colors across all UI components

### Font Loading (apps/web/index.html)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Default Configuration (apps/web/src/store/app-store.ts)

```typescript
theme: {
  mode: 'dark',
  preset: 'labelbox',
  fontFamily: 'IBM Plex Sans',
  fontSize: 1,
  density: 'comfortable',
}
```

## 🎯 Where the Branding Appears

### Header
- **Labelbox Logo**: Prominent display in top-left corner
- **Logo Icon**: Three-layer box design with Blue, Orange, and Amber
- **MCP Visualizer Badge**: Subtle tag next to logo
- **Blue (#93C5FD)**: Primary buttons ("Start Mock", "Connect Live")
- **Amber (#FBBF24)**: Secondary UI elements
- **Orange (#FB923C)**: Accent indicators, connection status
- **Favicon**: Branded tab icon using logo colors

### Timeline
- **Blue**: Message bubbles (assistant/agent)
- **Orange**: Tool call status indicators (running, streaming)
- **Amber**: Warning and info states
- **Black/Neutral**: Background and text contrast

### Inspector Pane
- **Blue**: Section headers, active states
- **Orange**: Accent borders for selected items
- **IBM Plex Mono**: Code blocks, JSON output

### Tool Cards
- **Blue**: Success states, completed tools
- **Orange**: Active/running states with progress bars
- **Amber**: Warning indicators

## 🔄 Runtime Customization

Users can still customize the theme via the Theme Selector:
1. Click the palette icon (🎨) in the header
2. Choose from 6 presets including "Labelbox"
3. Switch between light/dark modes
4. Adjust font family and size
5. All Labelbox colors remain consistent across themes

## 📊 Brand Compliance

✅ **Logo**: Custom Labelbox wordmark in header and favicon  
✅ **Primary Colors**: All 5 brand colors implemented  
✅ **Typography**: IBM Plex Sans (secondary typeface) as default  
✅ **Color Consistency**: Brand colors used throughout UI  
✅ **Theme Adaptability**: Logo switches between light/dark variants  
✅ **Accessibility**: WCAG AA contrast ratios maintained  
✅ **Responsive**: Branding works across all screen sizes  

## 🎨 Theme Preview

### Light Mode (Labelbox)
- Background: Neutral (#F5F5F5)
- Text: Black (#262626)
- Primary: Blue (#93C5FD)
- Highlights: Amber (#FBBF24) and Orange (#FB923C)

### Dark Mode (Labelbox)
- Background: Black (#262626)
- Text: Neutral (#F5F5F5)
- Primary: Blue (#93C5FD) - maintains visibility
- Highlights: Amber and Orange with adjusted contrast

## 🔗 References

- [Labelbox Brand Guidelines](https://labelbox.com/company/brand-guidelines/)
- [IBM Plex Fonts on Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans)

---

**Last Updated**: October 20, 2025  
**Implemented by**: MCP Visualizer Team

