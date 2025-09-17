# MoneyMate UI/UX and Design Tokens

This doc captures the visual language and how it maps to reusable tokens and components in the app.

## Philosophy
- Minimal but vibrant: clean layouts, generous spacing, bold accents.
- Hierarchy over clutter: put the most important info first; progressive disclosure for details.
- Motion as guidance: subtle transitions to orient users.

## Tokens
- Source: `constants/theme.ts`
- JSON export for design tools: `design-tokens/tokens.json`

### Colors (Light/Dark)
- Base: background, surface, card, text, textSecondary, border, muted
- Accent: tint (brand/accent), icon, tabIconDefault/Selected
- Feedback: success, warning, error
- Categories: groceries, entertainment, bills, transport, dining, savings, other

### Spacing, Radii, Shadows, Motion, Typography
- Spacing: xs–2xl; Radii: sm–pill; Shadows: platform-aware; Motion: fast–slower; Typography presets.

## Components
- `Button`: primary/outline/ghost; subtle feedback and haptics.
- `Card`: rounded, soft shadow.
- `Badge`: status/category label.
- `ProgressBar`: budget progress with color thresholds.
- `ChartPlaceholder`: drop-in area to integrate charts.
- `FAB`: floating action for quick add.

## Usage
- Use `useThemeColor` for semantic colors: `text`, `tint`, `background`, etc.
- Avoid hardcoded colors in components; rely on tokens.

## Accessibility
- Maintain contrast; do not rely on color alone—pair with icons/labels.
- Tap targets >= 44x44; support system text scaling.

## Figma/Uizard
- Import `design-tokens/tokens.json` using your plugin of choice (W3C/Style Dictionary compatible shape).
- Keep colors and scales in sync before making large UI changes.

## Next steps
- Replace placeholders with real charts (e.g., react-native-svg + victory/native or similar).
- Implement screen-specific components: Transactions list with swipe, Budgets, Wallets.
