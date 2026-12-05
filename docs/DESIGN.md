# MSN Safety Nets — Design System & Typography

## Brand Color Tokens

| Token | Hex Value | Usage |
| --- | --- | --- |
| Primary Terracotta | `#B5472D` | Primary brand accents, active nav indicators, focus rings, icon containers, primary CTA start |
| Deep Terracotta | `#8F3822` | Primary CTA gradient end, high-contrast terracotta text on Sand (`#F4E8D8`) |
| Dark Charcoal | `#2B2F36` | Headings, body copy, dark hero/CTA/footer sections |
| Highlight Sand | `#F4E8D8` | Soft highlight badges, promo cards, warm accent surfaces |
| Canvas White | `#FFFFFF` | Primary page background and elevated cards |
| Surface Off-White | `#FAFAFA` | Alternating section backgrounds |
| Muted Slate | `#4B5563` | Secondary supporting text on white/off-white surfaces |
| WhatsApp Green | `#25D366` | Dedicated WhatsApp action buttons |

### Primary CTA Gradient
```css
background: linear-gradient(135deg, #B5472D, #8F3822);
color: #FFFFFF;
```

## WCAG AA Contrast Notes
- `#FFFFFF` on `#B5472D`: **5.34:1** (passes AA for normal and large text)
- `#FFFFFF` on `#8F3822`: **7.67:1** (passes AAA)
- `#2B2F36` on `#FFFFFF`: **13.4:1** (passes AAA)
- `#2B2F36` on `#F4E8D8`: **11.1:1** (passes AAA)
- `#8F3822` on `#F4E8D8`: **6.34:1** (passes AA/AAA for badges and accent labels)
- `#F4E8D8` on `#2B2F36`: **11.1:1** (used for highlighted text on Charcoal dark surfaces; `#B5472D` text is never placed directly on `#2B2F36`)
- `#4B5563` on `#FFFFFF` / `#FAFAFA`: **~7.0:1** (passes AA/AAA)

## Typography (`next/font/google`)
- **Heading Font**: `Plus Jakarta Sans` (`--font-heading`, weights `600`, `700`, `800`) — applied to `h1`–`h4` and display labels.
- **Body Font**: `DM Sans` (`--font-body`, weights `400`, `500`, `600`, `700`) — applied to body copy, navigation, forms, and UI controls.
