# Design Guidelines: Financial Forecasting Application

## Design Approach
**Reference-Based Approach** inspired by modern FinTech platforms (TradingView, Robinhood, Coinbase) combined with data-visualization best practices from Bloomberg Terminal. This application prioritizes data clarity, professional aesthetics, and efficient information access for financial analysis.

## Core Design Principles
1. **Data-First Design**: Charts and metrics are the hero elements, not decorative imagery
2. **Professional Density**: Maximize information without clutter - financial users expect rich data
3. **Dark Mode Native**: Designed primarily for dark mode to reduce eye strain during extended analysis sessions
4. **Instant Clarity**: Critical information (current price, change %, forecast direction) visible at a glance
5. **Trust Through Precision**: Clean typography, exact numbers, clear visual hierarchies build confidence

## Color Palette

### Dark Mode (Primary)
- **Background Layers**: 
  - Base: 220 15% 8% (deep charcoal)
  - Elevated cards: 220 15% 12%
  - Highest elevation: 220 15% 16%
- **Primary Brand**: 210 100% 60% (professional blue - trust, stability)
- **Accent - Bullish**: 142 70% 50% (green for gains/uptrends)
- **Accent - Bearish**: 0 70% 58% (red for losses/downtrends)
- **Text**: 
  - Primary: 0 0% 95%
  - Secondary: 0 0% 70%
  - Muted: 0 0% 50%
- **Chart Grid**: 220 15% 20% (subtle, non-distracting)
- **Warning/Alert**: 38 92% 50% (amber for important notifications)

### Light Mode (Secondary)
- **Background**: 0 0% 98%
- **Cards**: 0 0% 100%
- Maintain same bullish/bearish accent colors with slightly adjusted saturation for contrast

## Typography
- **Primary Font**: Inter (Google Fonts) - excellent readability for numbers and data
- **Monospace Font**: JetBrains Mono - for precise financial figures, timestamps, and code-like data
- **Hierarchy**:
  - Large Display Numbers (prices): font-size 2.5rem, font-weight 700, monospace
  - Section Headers: font-size 1.25rem, font-weight 600
  - Body/Labels: font-size 0.875rem, font-weight 400
  - Micro Data: font-size 0.75rem, font-weight 500, uppercase tracking

## Layout System
**Spacing Primitives**: Tailwind units of 1, 2, 4, 6, 8, 12, 16
- Tight spacing (1-2) for related data points
- Medium spacing (4-6) between component sections
- Large spacing (8-12) between major UI regions
- Extra large (16) for top-level page margins

**Grid Structure**: 
- 24-column grid system for precise financial data alignment
- Sidebar: 280px fixed width for instrument selector and controls
- Main content: Fluid with max-width of remaining viewport
- Responsive breakpoints collapse sidebar to top drawer on mobile

## Component Library

### Primary Components

**Navigation Header** (Fixed top, 64px height)
- Logo/brand left
- Global search bar center (instrument quick-search)
- User account, settings, theme toggle right
- Background: Elevated card color with bottom border
- Add subtle shadow for depth

**Instrument Selector Panel** (Left sidebar)
- Search input with autocomplete
- Categorized tabs: Stocks | Crypto | ForEx
- List view with:
  - Instrument symbol (bold, larger)
  - Current price (monospace)
  - % change with color coding (green/red)
  - Mini sparkline chart (optional)
- Favorites/watchlist section at top
- Background: Base dark color

**Chart Container** (Main focal point)
- Full-height candlestick visualization
- Toolbar above chart:
  - Time interval selector (1m, 5m, 15m, 1h, 1d, 1w)
  - Chart type toggle (Candlestick, Line, Area)
  - Drawing tools icon
  - Fullscreen toggle
- Forecast overlay:
  - Predicted candles with dashed borders
  - Confidence bands with semi-transparent fill
  - Clear visual separator between historical and predicted
- Legend showing: Historical | Forecast Model Name
- Zoom controls and date range selector

**Forecast Control Panel** (Below or beside chart)
- Horizon selector with prominent buttons:
  - 1 Hour | 3 Hours | 24 Hours | 72 Hours
  - Custom range input
- Model selector dropdown (ARIMA, LSTM, GRU, Ensemble)
- "Generate Forecast" primary action button (brand blue, prominent)
- Last updated timestamp

**Metrics Dashboard** (Card grid below chart)
- 3-4 column grid of metric cards
- Each card displays:
  - Metric name (RMSE, MAE, MAPE, Accuracy)
  - Large numerical value (monospace)
  - Comparison vs. other models (if applicable)
  - Micro chart showing metric trend
- Card background: Elevated dark with subtle border

**Model Comparison Table**
- Sortable columns: Model | RMSE | MAE | MAPE | Training Time
- Row highlighting on hover
- Active model highlighted with brand color accent
- Toggle switches to show/hide models on chart

**Data Table View** (Tabbed alternative to chart)
- Columns: Timestamp | Open | High | Low | Close | Volume | Predicted (if applicable)
- Alternating row colors for readability
- Fixed header on scroll
- Export to CSV button in header
- Color-coded predicted values

### Secondary Components

**Status Indicators**
- Loading: Skeleton screens with subtle shimmer animation
- Success: Green checkmark with brief message
- Error: Red alert with clear error message
- Processing: Animated dots or progress bar

**Tooltips**
- Dark background with white text
- Appear on hover over chart data points
- Show: Timestamp, OHLC values, volume, predicted value
- Arrow pointing to data point

**Modal Dialogs**
- Settings modal for app preferences
- Export options modal (PNG, CSV, JSON)
- Model details modal (hyperparameters, training info)
- Centered, with backdrop blur

## Interactions & Animations

**Chart Interactions**
- Crosshair cursor on hover showing price levels
- Zoom: Scroll wheel or pinch gesture
- Pan: Click-drag to move through time
- Smooth transitions when changing instruments (300ms ease)

**Loading States**
- Skeleton screens for chart and data (pulsing gradient)
- Spinner for forecast generation
- Progress bar for model training (if applicable)

**Micro-interactions**
- Button hover: Slight background lightening
- Card hover: Subtle elevation increase (shadow)
- Tab switching: Sliding underline indicator
- Price updates: Brief highlight flash (green/red based on direction)

**Minimal Animation Philosophy**
- Avoid distracting animations during analysis
- Use motion only for state feedback and smooth transitions
- Respect user's reduced motion preferences

## Visual Hierarchy

**Information Priority**
1. Current price and change % (largest, most prominent)
2. Candlestick chart (dominant screen space)
3. Forecast horizon and model controls (clear CTAs)
4. Performance metrics (secondary data cards)
5. Detailed data table (tertiary, optional view)

**Reading Pattern**: 
- Left-to-right: Instrument selector → Chart → Metrics
- Top-to-bottom: Current price → Chart → Controls → Detailed metrics

## Responsive Strategy

**Desktop (1920px+)**: 
- Sidebar + full chart + metrics grid (4 columns)

**Laptop (1280-1920px)**: 
- Sidebar + chart + metrics grid (3 columns)

**Tablet (768-1280px)**: 
- Collapsible sidebar (drawer) + chart + metrics grid (2 columns)

**Mobile (<768px)**:
- Top navigation with hamburger menu
- Full-width chart (optimized for touch)
- Stacked controls and metrics (1 column)
- Swipe gestures for chart navigation

## Accessibility
- WCAG AA contrast ratios minimum
- Keyboard navigation for all controls
- ARIA labels for chart data points
- Screen reader announcements for price updates
- Focus indicators on all interactive elements
- Color-blind friendly: Don't rely solely on green/red, use icons/labels

## Images
**No Hero Images**: This is a data application, not a marketing site. The chart IS the hero element. Any imagery should be:
- Instrument logos/icons (small, 24px-32px)
- Empty state illustrations (when no instrument selected)
- Error state graphics (404, connection issues)
- All images should be minimal, icon-style, not photographic