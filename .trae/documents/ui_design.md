# UI Design Document - Tu Aliado Delivery

## 1. Color Palette
- **Primary (Brand):** Navy Blue (Trust, Professionalism). Example: `bg-slate-900` or `bg-blue-900`.
- **Accent (CTA):** Vibrant Orange (Energy, Urgency). Example: `bg-orange-500` hover `bg-orange-600`.
- **Background:** White / Light Gray (`bg-slate-50`) for sections to create contrast.
- **Text:** Dark Slate (`text-slate-800`) for readability.

## 2. Typography
- **Headings:** Sans-serif, Bold/Extrabold (e.g., Inter or Roboto).
- **Body:** Sans-serif, Regular, legible sizes (16px+).
- **Hierarchy:**
    - H1: Hero Title (Large, Impactful).
    - H2: Section Headers.
    - H3: Card Titles.

## 3. Component Styles
- **Buttons:** Rounded corners (`rounded-lg` or `rounded-full`), shadow on hover.
- **Cards:** White background, subtle shadow (`shadow-md`), rounded corners (`rounded-xl`).
- **Icons:** Consistent stroke width, matching brand colors.

## 4. Layout
- **Hero:** Full height or large padding top/bottom. Split layout (Text Left, Image Right) on desktop, Stacked on mobile.
- **Services:** Grid layout (1 col mobile, 3 cols desktop).
- **Advantages:** Two columns (Text/List Left, Image/Graphic Right) or Centered List.
- **Testimonials:** Grid or Flex row of cards.

## 5. Responsive Behavior
- **Mobile First:** Ensure padding is comfortable on touch devices.
- **Navigation:** Simple header, possibly sticky.
- **Floating Elements:** WhatsApp button fixed at bottom-right on mobile.
