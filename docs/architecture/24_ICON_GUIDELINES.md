# 24 — ICON SYSTEM & VECTOR GRAPHICS GUIDELINES

## Purpose
This document defines icon library usage, vector sizing standards, color dynamic bindings, and category icon mappings across the Maanyag application.

## Scope
Applies to Lucide React Native (`lucide-react-native`), custom SVG icons, category iconography, and visual tab icons.

## Approved Icon Library
The official vector icon library for Maanyag is **Lucide React Native (`lucide-react-native`)**.

## Standard Icon Import Specification
Always import icons individually directly from `lucide-react-native`.

```typescript
import { Compass, Receipt, Camera, BarChart3, User, Settings, Download, FileText, Tag } from 'lucide-react-native';
```

## Category Icon Mapping (`src/shared/ui/CategoryIcon.tsx`)
Expense categories MUST render co-located, consistent iconography and background colors:

| Category | Icon Name | Default Accent Color |
| :--- | :--- | :--- |
| **Electricity** | `Zap` | `#FF8A65` (Coral) |
| **Water** | `Droplets` | `#56CCF2` (Cyan) |
| **Internet** | `Wifi` | `#7E57A8` (Mauve) |
| **Grocery** | `ShoppingCart` | `#F2994A` (Orange) |
| **Food** | `Utensils` | `#FF8A65` (Coral) |
| **Transportation** | `Car` | `#56CCF2` (Blue) |
| **Shopping** | `ShoppingBag` | `#BB6BD9` (Purple) |
| **Healthcare** | `HeartPulse` | `#26A69A` (Teal) |
| **Education** | `GraduationCap` | `#5C6BC0` (Indigo) |
| **Entertainment** | `Film` | `#FF8A65` (Coral) |
| **Others** | `MoreHorizontal` | `#8A8198` (Muted) |

## Mandatory Icon Rules
1. **Dynamic Color Binding**: Icons MUST consume theme colors dynamically (`color={themeColors.text}` or `color={themeColors.primary}`). Never hardcode static black (`#000`) or white (`#FFF`) unless rendered inside an explicit brand pill background.
2. **Standard Stroke Widths**:
   - Tab Icons: `strokeWidth={focused ? 2.5 : 2}`
   - Action / List Icons: `strokeWidth={2}`
   - Small Badge Icons: `strokeWidth={1.5}`
3. **Standard Sizes**:
   - Small / Inline: `size={16}` or `size={18}`
   - Standard Button / Action: `size={20}` or `size={22}`
   - Tab Navigation: `size={24}`
   - Hero Featured Circle: `size={32}` or `size={48}`

## Allowed
- Rendering Lucide icons wrapped in circular container views (`CategoryIcon.tsx`).
- Using custom SVG components for brand logos via `react-native-svg`.

## Forbidden
- ❌ **No Mixing Icon Libraries**: Never import `@expo/vector-icons`, FontAwesome, or Ionicons. Stick 100% to Lucide React Native for icon consistency!
- ❌ **No PNG Image Fallbacks for Icons**: Never use raster PNG images for standard UI icons.

## Best Practices
- Keep icon sizing proportional to adjacent typography size.
- Maintain consistent stroke weights across the app.

## Common Mistakes
- Hardcoding static icon colors that become invisible when switching to Dark Mode.
- Importing icons from generic web packages instead of `lucide-react-native`.

## Enterprise Recommendations
Centralize category icon mapping strictly in `CategoryIcon.tsx`. This guarantees that if a category icon or color palette changes, it updates instantly everywhere across the application.
