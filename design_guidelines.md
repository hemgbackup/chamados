# Design Guidelines: Chamados TI - Hospital Estância Morro Grande

## Design Approach

**Selected Approach:** Design System - Material Design Principles
**Rationale:** This is a utility-focused, data-intensive internal application where clarity, efficiency, and consistency are paramount. Material Design's established patterns for forms, tables, and feedback mechanisms align perfectly with healthcare IT needs.

**Core Principles:**
- Functional clarity over decorative elements
- Immediate visual feedback for all actions
- Accessible to users of varying technical literacy
- Professional, trustworthy healthcare aesthetic
- Fast, efficient task completion

---

## Typography System

**Font Family:**
- Primary: Inter (via Google Fonts CDN)
- Fallback: system-ui, -apple-system, sans-serif

**Type Scale:**
- Display/Headers: text-3xl (30px) - Bold (700)
- Page Titles: text-2xl (24px) - Semibold (600)
- Section Headers: text-xl (20px) - Semibold (600)
- Body Large: text-lg (18px) - Regular (400)
- Body Default: text-base (16px) - Regular (400)
- Body Small/Labels: text-sm (14px) - Medium (500)
- Captions/Metadata: text-xs (12px) - Regular (400)

**Line Heights:**
- Headers: leading-tight (1.25)
- Body text: leading-relaxed (1.625)
- Form labels: leading-normal (1.5)

---

## Layout & Spacing System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Micro spacing (between related elements): space-2, gap-2
- Component internal padding: p-4, py-4, px-6
- Section spacing: space-6, mb-6, mt-8
- Page margins: p-8, px-6 (mobile), px-8 (desktop)

**Container Strategy:**
- Public Form Page (`/abrir`): max-w-2xl mx-auto (centered, single column)
- Admin Dashboard (`/admin`): max-w-7xl mx-auto (wider for table display)
- Mobile: Full width with px-4 padding
- Desktop: Constrained width with generous side margins

**Grid System:**
- Form inputs: Single column stack on mobile, maintain single column on desktop for clarity
- Admin table: Responsive table with horizontal scroll on mobile, full display on desktop
- Card layouts: grid-cols-1 on all viewports (no multi-column for this app)

---

## Component Library

### Navigation & Header
**Top Bar (Both Pages):**
- Fixed height: h-16
- Hospital branding: Left-aligned logo/text
- Page title: Center-aligned, text-xl, semibold
- Padding: px-6, py-4
- Shadow: shadow-sm for subtle elevation

### Public Form Page (`/abrir`)

**Hero Section:**
- NO hero image - functional utility page
- Centered heading with hospital name and "Abrir Chamado de TI"
- Brief instruction text: "Preencha os campos abaixo para registrar seu chamado"
- Vertical padding: py-8

**Form Container:**
- Card elevation: shadow-md, rounded-lg
- Internal padding: p-6 (mobile), p-8 (desktop)
- Background: Distinct from page background for clear boundaries

**Form Elements:**
- Label above input pattern
- Label styling: text-sm, font-medium, mb-2
- Input fields: Full width, h-12, rounded-md, px-4
- Dropdowns (Setor, Tipo): Same styling as text inputs, with chevron icon (Heroicons)
- Textarea (Descrição): min-h-32, rounded-md, p-4
- Focus states: Ring outline (ring-2) with appropriate offset
- All inputs: border, consistent border-width

**Submit Button:**
- Full width on mobile, auto width (px-8) on desktop, right-aligned
- Height: h-12
- Text: text-base, font-semibold
- Rounded: rounded-md
- Icon: Plus icon from Heroicons before text

**Success Message:**
- Alert box: p-4, rounded-md, mt-4
- Icon: Checkmark circle (Heroicons) before text
- Text: "Chamado #[ID] aberto com sucesso!"

### Admin Dashboard (`/admin`)

**Dashboard Header:**
- Title and live indicator: Flexbox layout
- Title: text-2xl on left
- Live status indicator: Small dot animation + "Atualizado há X segundos"
- Spacing: mb-8

**Table Component:**
- Container: shadow-md, rounded-lg, overflow-hidden
- Header row: Semibold text, py-4, px-6
- Data rows: py-4, px-6, border-bottom
- Hover state: Subtle background change on row hover
- Columns: 
  - Nº Chamado: w-24, text-center
  - Nome: flex-1, min-w-40
  - Setor: w-40
  - Tipo: w-36
  - Data/Hora: w-44, text-sm
  - Status: w-32, badge component
  - Ações: w-40, text-right

**Status Badges:**
- Pill shape: rounded-full, px-3, py-1
- Text: text-xs, font-medium, uppercase
- Icon: Small dot before text
- "Aberto": Default styling
- "Resolvido": Distinct styling

**Action Button (Resolver):**
- Size: h-9, px-4
- Text: text-sm
- Rounded: rounded-md
- Icon: Check icon (Heroicons) before text
- Disabled state when already resolved

**Empty State:**
- Centered content: text-center, py-16
- Icon: Large inbox icon (Heroicons)
- Message: "Nenhum chamado registrado"

**Mobile Table:**
- Transform to card layout below md breakpoint
- Each row becomes a card: p-4, rounded-lg, mb-4, shadow
- Stacked label-value pairs within cards
- Action button: Full width at bottom of card

### QR Code Section (Admin)

**QR Display Card:**
- Position: Fixed bottom-right on desktop, sticky bottom on mobile
- Card: p-6, rounded-lg, shadow-xl
- QR Code: Centered, mb-4
- Instructions: text-sm, text-center
- Download/Print button: w-full, h-10

---

## Responsive Behavior

**Breakpoints:**
- Mobile-first approach
- Key breakpoint: md (768px) for major layout shifts
- Additional refinements at lg (1024px)

**Mobile (< 768px):**
- Single column layouts throughout
- Full-width buttons
- Stacked form fields
- Card-based table display
- Reduced padding: p-4 instead of p-8
- Smaller text: Reduce headers by one size

**Desktop (≥ 768px):**
- Wider containers
- Table displays as traditional table
- Buttons auto-width, right-aligned where appropriate
- Increased whitespace
- QR code fixed position

---

## Interactive States & Feedback

**Form Validation:**
- Required field indicator: Asterisk in label
- Error state: Red ring, error message below field (text-sm)
- Success state: Green ring after successful submission

**Loading States:**
- Submit button: Spinner icon (Heroicons) replaces text during submission
- Admin table: Subtle loading indicator during auto-refresh
- Disable buttons during processing

**Auto-refresh Indicator:**
- Subtle pulse animation on refresh
- Timestamp: "Atualizado há 5s, 10s, 15s..."
- Visual feedback without disrupting workflow

---

## Accessibility Implementation

- All form inputs: Proper label associations (htmlFor/id)
- Focus indicators: Clear, consistent ring-2 outlines
- Keyboard navigation: Logical tab order throughout
- ARIA labels: On icon-only buttons
- Color contrast: Ensure all text meets WCAG AA standards
- Screen reader announcements: For success/error messages
- Table headers: Proper th scope attributes

---

## Animation Guidelines

**Minimal, Purposeful Animations:**
- Success message: Gentle fade-in (300ms)
- Status badge changes: Quick transition (200ms)
- Table row hover: Instant background change (no transition)
- Loading spinners: Smooth rotation
- NO page transitions, NO scroll animations, NO decorative effects

---

## Icons

**Icon Library:** Heroicons (outline style via CDN)

**Required Icons:**
- Plus (submit chamado button)
- Check (resolver button)
- ChevronDown (dropdowns)
- CheckCircle (success message)
- Inbox (empty state)
- Clock (timestamp)
- Download/Printer (QR code actions)
- Dot (status indicators, live indicator)

**Icon Sizing:**
- Button icons: w-5 h-5
- Table icons: w-4 h-4
- Empty state icon: w-16 h-16
- Status dots: w-2 h-2

---

## Images

**NO images required for this application.**

This is a pure utility interface focused on data entry and display. The only visual asset is the QR code, which is programmatically generated and displayed functionally (not as decorative element).