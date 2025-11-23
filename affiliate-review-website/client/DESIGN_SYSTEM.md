# Design System - Hướng Dẫn Sử Dụng

## Tổng Quan

Design system của TechSavvy Review được xây dựng dựa trên CSS Variables, giúp dễ dàng customize và maintain. Hệ thống bao gồm:

- ✅ Color palette đầy đủ (Primary, Secondary, Accent, Success, Warning, Danger, Neutral)
- ✅ Typography scale (font sizes, weights, line heights)
- ✅ Spacing system (4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px)
- ✅ Border radius values
- ✅ Shadow levels (sm, md, lg, xl, 2xl)
- ✅ Z-index scale
- ✅ Transition timings
- ✅ Utility classes
- ✅ Dark mode support

---

## 📁 File Structure

```
client/src/assets/styles/
├── variables.css   # CSS Variables (colors, spacing, typography...)
└── global.css      # Global styles, resets, utilities
```

---

## 🎨 Sử Dụng CSS Variables

### Colors

```css
/* Primary Blue */
background-color: var(--primary);          /* #1a7dff */
background-color: var(--primary-light);    /* Lighter shade */
background-color: var(--primary-dark);     /* Darker shade */

/* Secondary Purple */
background-color: var(--secondary);

/* Accent Orange (CTA) */
background-color: var(--accent);

/* Success, Warning, Danger */
background-color: var(--success);
background-color: var(--warning);
background-color: var(--danger);

/* Neutral/Gray */
background-color: var(--gray-100);
background-color: var(--gray-500);
background-color: var(--gray-900);

/* Text Colors */
color: var(--text-primary);     /* Main text */
color: var(--text-secondary);   /* Secondary text */
color: var(--text-muted);       /* Muted text */
```

### Typography

```css
/* Font Families */
font-family: var(--font-sans);      /* Inter */
font-family: var(--font-display);   /* Outfit for headings */
font-family: var(--font-mono);      /* Code */

/* Font Sizes */
font-size: var(--text-xs);    /* 12px */
font-size: var(--text-sm);    /* 14px */
font-size: var(--text-base);  /* 16px - default */
font-size: var(--text-lg);    /* 18px */
font-size: var(--text-xl);    /* 20px */
font-size: var(--text-2xl);   /* 24px */
font-size: var(--text-3xl);   /* 30px */
font-size: var(--text-4xl);   /* 36px */
font-size: var(--text-5xl);   /* 48px */

/* Font Weights */
font-weight: var(--weight-light);      /* 300 */
font-weight: var(--weight-normal);     /* 400 */
font-weight: var(--weight-medium);     /* 500 */
font-weight: var(--weight-semibold);   /* 600 */
font-weight: var(--weight-bold);       /* 700 */
```

### Spacing

```css
/* Margin/Padding */
margin: var(--space-xs);    /* 4px */
margin: var(--space-sm);    /* 8px */
margin: var(--space-md);    /* 16px */
margin: var(--space-lg);    /* 24px */
margin: var(--space-xl);    /* 32px */
margin: var(--space-2xl);   /* 48px */
margin: var(--space-3xl);   /* 64px */
margin: var(--space-4xl);   /* 96px */

/* Border Radius */
border-radius: var(--radius-sm);    /* 4px */
border-radius: var(--radius-md);    /* 8px */
border-radius: var(--radius-lg);    /* 12px */
border-radius: var(--radius-xl);    /* 16px */
border-radius: var(--radius-full);  /* 9999px - fully rounded */

/* Shadows */
box-shadow: var(--shadow-sm);
box-shadow: var(--shadow-md);
box-shadow: var(--shadow-lg);
box-shadow: var(--shadow-xl);
box-shadow: var(--shadow-primary);  /* Blue shadow */
box-shadow: var(--shadow-accent);   /* Orange shadow */
```

### Transitions

```css
transition: var(--transition-fast);   /* 150ms */
transition: var(--transition-base);   /* 250ms */
transition: var(--transition-slow);   /* 350ms */
transition: var(--transition-all);    /* all 250ms */
```

---

## 🛠️ Utility Classes

### Buttons

```jsx
import './assets/styles/global.css';

<button className="btn btn-primary">Primary Button</button>
<button className="btn btn-accent">CTA Button</button>
<button className="btn btn-secondary">Secondary</button>
<button className="btn btn-outline">Outline</button>
<button className="btn btn-ghost">Ghost</button>

{/* Sizes */}
<button className="btn btn-primary btn-sm">Small</button>
<button className="btn btn-primary">Default</button>
<button className="btn btn-primary btn-lg">Large</button>
<button className="btn btn-primary btn-full">Full Width</button>
```

### Cards

```jsx
<div className="card">
  <h3>Card Title</h3>
  <p>Card content here</p>
</div>

{/* Hover effect is built-in */}
```

### Layout

```jsx
{/* Container */}
<div className="container">
  {/* Content here - max-width: 1280px */}
</div>

{/* Flexbox */}
<div className="d-flex justify-between align-center gap-3">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

{/* Grid */}
<div className="d-grid grid-3 gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Spacing Utilities

```jsx
<div className="mt-4 mb-3 p-2">
  {/* mt-4: margin-top: 24px */}
  {/* mb-3: margin-bottom: 16px */}
  {/* p-2: padding: 8px */}
</div>
```

### Text Utilities

```jsx
<p className="text-center text-primary">Centered primary text</p>
<p className="text-left text-secondary">Left aligned secondary text</p>
<p className="text-muted">Muted text</p>
```

---

## 🌓 Dark Mode

### Setup ThemeContext

```jsx
// In your App.js or index.js
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      {/* Your app components */}
    </ThemeProvider>
  );
}
```

### Use Dark Mode

```jsx
import { useTheme } from '../context/ThemeContext';

function Header() {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <header>
      <button onClick={toggleTheme}>
        {isDark ? '☀️ Light' : '🌙 Dark'}
      </button>
    </header>
  );
}
```

### CSS Automatically Adapts

Khi `dark-mode` class được thêm vào `<html>`, các CSS variables sau sẽ tự động thay đổi:

```css
.dark-mode {
  --bg-primary: var(--gray-900);       /* White → Dark */
  --bg-secondary: var(--gray-800);
  --bg-tertiary: var(--gray-700);
  --text-primary: var(--gray-50);      /* Dark → White */
  --text-secondary: var(--gray-300);
  --border-light: var(--gray-700);
}
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Default: Mobile first */

/* Tablet */
@media (min-width: 768px) {
  /* Tablet styles */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Desktop styles */
}

/* Large Desktop */
@media (min-width: 1280px) {
  /* Large desktop styles */
}
```

### Built-in Responsive Utilities

Grid columns automatically stack on mobile:

```jsx
<div className="d-grid grid-3">
  {/* 3 columns on desktop, 1 column on mobile */}
</div>
```

---

## 🎯 Best Practices

### ✅ DO:
- Sử dụng CSS variables cho colors, spacing, typography
- Sử dụng utility classes cho layout nhanh
- Sử dụng semantic color names (`--primary`, `--success`) thay vì hex codes
- Maintain consistency với spacing scale

### ❌ DON'T:
- Hardcode colors (`#1a7dff`) → Use `var(--primary)`
- Hardcode spacing (`16px`) → Use `var(--space-md)`
- Tạo custom shadow values → Use predefined shadows

---

## 🎨 Color Reference Quick Guide

| Variable | Hex | Usage |
|----------|-----|-------|
| `--primary` | #1a7dff | Main brand color, buttons, links |
| `--secondary` | #8f34ff | Highlights, badges |
| `--accent` | #ff9419 | CTA buttons, hot deals |
| `--success` | #34cc78 | Success messages, positive ratings |
| `--warning` | #f59e0b | Warnings, medium priority |
| `--danger` | #f44336 | Errors, delete actions |
| `--gray-900` | #111827 | Primary text |
| `--gray-600` | #4b5563 | Secondary text |
| `--gray-400` | #9ca3af | Muted text |

---

## 📦 Example Component

```jsx
function ProductCard({ product }) {
  return (
    <div className="card">
      <img 
        src={product.image} 
        alt={product.name}
        className="rounded-lg"
        style={{ marginBottom: 'var(--space-md)' }}
      />
      <h3 className="text-2xl" style={{ color: 'var(--text-primary)' }}>
        {product.name}
      </h3>
      <p className="text-secondary mb-3">
        {product.description}
      </p>
      <div className="d-flex justify-between align-center">
        <span style={{ 
          fontSize: 'var(--text-2xl)',
          fontWeight: 'var(--weight-bold)',
          color: 'var(--primary)'
        }}>
          ${product.price}
        </span>
        <button className="btn btn-accent">
          Buy Now
        </button>
      </div>
    </div>
  );
}
```

---

## 🚀 Getting Started

1. Import styles vào `App.js`:
```jsx
import './assets/styles/variables.css';
import './assets/styles/global.css';
```

2. Wrap app với `ThemeProvider`:
```jsx
import { ThemeProvider } from './context/ThemeContext';

<ThemeProvider>
  <App />
</ThemeProvider>
```

3. Start using CSS variables và utility classes!

---

**Happy coding! 🎉**
