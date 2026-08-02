# DESIGN SYSTEM: Maanyag (Theme-Matched Mockup v2 Tokens)

Maanyag features a custom Filipino-tailored visual design with rich warm paper textures, deep plum headers, and vibrant coral accents.

---

## Token Specifications (`src/shared/theme/`)

### Colors (`colors.ts`)
```typescript
export const colors = {
  brand: {
    plum: '#42224A',        // Deep Plum Header & Hero Card
    coral: '#EF8767',       // Vibrant Coral Action Buttons & Urgent Alerts
    mauve: '#8F659A',       // Mauve Sub-headers & Icons
    primary: '#42224A',
    accent: '#EF8767',
  },
  neutral: {
    paper: '#F7F4F7',       // Warm Paper App Background
    ink: '#120216',         // High Contrast Ink Text
    gray: '#9A97A0',        // Soft Subtext
    white: '#FFFFFF',
    border: '#F0EDF1',
  },
  utility: {
    electricity: '#EF8767',
    water: '#8F659A',
    internet: '#42224A',
    grocery: '#120216',
  }
};
```

---

## Typography & Copy Standards
- **Header**: "Kumusta," + Name (Filipino greeting)
- **Hero Spend**: "Gastos ngayong buwan" (₱12,560.00)
- **Upcoming Bills**: "Mga darating na bayarin" -> "Tingnan lahat"
- **Recent Receipts**: "Kamakailang resibo" -> "Vault"
- **Time Headers**: "Ngayon", "Kahapon"
- **Categories**: "Kuryente", "Tubig", "Internet", "Grocery"
