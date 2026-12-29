# DESIGN.md

The source of truth for how this product looks and behaves. Read it before creating or changing any UI. If a request conflicts with this file, say so and ask. If something is not covered, choose the quieter option.

## 1. Direction

Calm, natural and precise. Large, tight headlines, warm butter surfaces with cobalt actions in light, slate with butter actions in dark, thin lines and generous space. Color and typography carry the character; decoration does not.

- **Quiet surroundings, one strong element.** Each page has a single memorable thing. Everything else supports it.
- **Content decides the layout.** Start from what must be shown, then choose a structure. Never start from a template.
- **Every element has a job.** If removing it loses no information or function, remove it.

Reference for feeling only: https://www.kibo-ui.com. Do not copy its layout, text, logo, hero gradient or card grid.

## 2. Color

Two themes with the same roles. Dark is its own palette, not an inversion.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F3ECCB` | `#252E3D` | Page background: butter / slate |
| `--surface` | `#E8DFB6` | `#313C4E` | Secondary areas, code, hovered rows |
| `--line` | `#D3C99B` | `#465367` | Dividers and panel borders |
| `--control-line` | `#7B764A` | `#8593A8` | Borders of inputs, checkboxes and selects |
| `--text` | `#303A1E` | `#F1EBD3` | Headings and body |
| `--text-muted` | `#585E3A` | `#B4BCC8` | Supporting text |
| `--accent` | `#2B4FA8` | `#EBCF6B` | Primary action, links, focus, selected state: cobalt / butter |
| `--accent-hover` | `#213E86` | `#F3DE93` | Hover on accent |
| `--on-accent` | `#F3ECCB` | `#252E3D` | Text on accent |
| `--success` | `#2A6232` | `#8FCB9B` | Success only |
| `--warning` | `#7A4A00` | `#F0B070` | Warning only |
| `--danger` | `#A62A22` | `#F5A39A` | Errors and destructive actions only |

- Light: butter background, olive text, cobalt action. Dark: slate background, warm cream text, butter action.
- No pure black, pure white or neutral gray in the UI.
- Accent covers at most 10% of any screen. It means "you can act here" or "this is selected". No third decorative color.
- Charts may add colors when the data needs them.
- Never communicate state by color alone; add text or an icon.
- Components use tokens only and never check which theme is active.
- If the site already has a theme switch, reuse its logic unchanged. If it has none, follow the system setting with `prefers-color-scheme` in CSS and add no switch.
- Set `color-scheme` for each theme so native controls and scrollbars match. No flash of the wrong theme on load.

## 3. Typography

**Geist** for everything, with `system-ui, sans-serif` as fallback. **Geist Mono** only for code, commands and keyboard keys.

| Role | Size / line height | Weight | Letter spacing |
|---|---|---|---|
| Display | `clamp(2.5rem, 6vw, 4rem)` / 1.05 | 600 | -0.04em |
| H1, app pages | 32px / 1.2 | 600 | -0.025em |
| H2 | 28px / 1.2 | 600 | -0.02em |
| H3 | 20px / 1.35 | 600 | -0.01em |
| Body | 16px / 1.6 | 400 | 0 |
| UI and tables | 14px / 1.45 | 400 or 500 | 0 |
| Caption | 13px / 1.4 | 400 | 0 |

- Weights: 400, 500 and 600 only.
- Body lines stay under 70 characters.
- Sentence case everywhere, including buttons, labels and table headers.
- Left-align by default. Center only a short, standalone message.
- Use tabular figures in tables and changing numbers.
- Create hierarchy with size and space before weight or color.

## 4. Space and layout

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px. No other values.
- Content width: 1200px maximum. Reading width: 680px maximum.
- Page side padding: 16px on mobile, 24px on tablet, 32px on desktop.
- Space inside a group is clearly smaller than space between groups.
- Section spacing varies with content, from 48 to 96px. Do not give every section the same height and rhythm.
- Asymmetric columns are welcome when one side matters more.
- App screens can be dense. Marketing and portfolio pages need more room.

Choose the structure by content:

| Content | Use |
|---|---|
| Comparable items with several attributes | Table |
| Items scanned in order | List with dividers |
| Steps | Numbered list |
| A few projects or products | Text-led list or features; images live in the gallery |
| Independent objects people open or move | Cards |

**Existing structure wins.** When redesigning an existing site, keep its pages, sections and their order roughly where they are. Improve spacing, hierarchy and styling inside that structure.

## 5. Shape and depth

- Radius: 6px for small controls, 8px for buttons and inputs, 12px for panels and images. Full radius only for avatars and switches.
- Separate content with space first, then a 1px line, then a surface color. Do not use all three together.
- Shadows only on things that float: menus, popovers, dialogs and dragged items.
- Never put a card inside a card.

## 6. Components

**Buttons**
- 40px high; 44px on touch layouts.
- One primary button per view or dialog. Others are outlined or plain.
- Labels name the result: "Save changes", "Delete project". Never "Submit" or "Get started" when something more specific is true.

**Forms**
- Visible label above every field. A placeholder is an example, not a label.
- Show errors next to the field, explain the fix and keep what the user typed.
- Single column unless fields clearly belong together, such as city and postcode.

**Navigation**
- Plain words, a clear current-page state and no more items than needed.

**Tables**
- Left-align text, right-align numbers. Horizontal lines only.
- On mobile, scroll inside the table container or show a purpose-built list.

**Dialogs**
- Only for short, focused tasks. Escape closes them and focus returns to the trigger.

**Icons**
- One set, Lucide, at 16 or 20px. Use an icon when it speeds up recognition, not beside every heading.
- Icon-only buttons need an accessible name and a tooltip.

**Images**
- Images belong in the gallery, not on the home page. The home page may link to the gallery in text.
- In the gallery, keep original proportions, reserve space to avoid layout shift, lazy-load below the fold and write useful alt text.
- Opening an image must work by keyboard: arrows move, Escape closes, focus returns.
- Use real screenshots, photos or product UI. If none exist, leave a labeled placeholder and tell the user what is needed.

**Library components**
- Restyle every imported component with these tokens. Default library styling is unfinished work.

## 7. States

Build all states that can occur:

- Default, hover, active, focus, disabled and selected
- Loading: keep the layout stable; use skeletons only when the final shape is known
- Empty: say what belongs here and offer the first action
- Error: say what happened and what to do next
- Long names, missing images, one item and hundreds of items

## 8. Motion

- Motion explains a change: opening, moving, reordering or confirming.
- 120-200ms with ease-out. Animate only opacity and transform where possible.
- No animation on page load or scroll by default.
- Respect `prefers-reduced-motion`.

## 9. Writing

- Short, concrete and plain. Say what the thing is and what it does.
- Headlines must be specific to this product. If a competitor could use the same headline unchanged, rewrite it.
- Use the same word for the same action throughout a flow.
- Never invent testimonials, customers, logos, awards, statistics or quotes. Mark sample data clearly.

## 10. Never do this

These patterns make an interface look generated. Do not use them unless the user explicitly asks.

**Color and effects**
- Purple, indigo or blue-violet gradients
- Gradient text, gradient buttons or gradient section backgrounds
- Glows, blurred blobs, particles, glass panels or decorative grid and dot backgrounds
- Plain black-and-white or all-gray pages
- Many unrelated bright colors
- Near-black page with a neon accent
- Cream page with a serif headline and terracotta accent

**Layout**
- Centered hero with a pill badge, headline, subtitle and two buttons
- Three equal cards with an icon, title and one sentence
- A page made entirely of same-size rounded cards, or a bento grid without a content reason
- The sequence hero, logos, features, testimonials, pricing, FAQ and CTA by default
- Rows of oversized statistics
- Colored stripe on the edge of a card

**Details**
- Emoji as icons or in headings
- Icons inside tinted squares or circles
- Small all-caps label above headings
- One headline word in another color, style or font
- 01 / 02 / 03 markers when order does not matter
- Decorative status dots, fake browser windows or fake terminals
- Arrow after every link

**Motion**
- Fade-and-slide-up on scroll
- Cards that lift, scale or glow on hover
- Typewriter text, counting numbers or endless marquees

**Copy**
- "Elevate", "Unleash", "Seamless", "Supercharge", "Next-generation", "Effortless"
- "Not just X, but Y" and "Where X meets Y"

Do not replace one cliche with another. Go back to the content and choose what fits it.

## 11. Accessibility and responsiveness

- Text contrast at least 4.5:1; large text, control borders and meaningful icons at least 3:1.
- Everything works by keyboard. Focus is a visible 2px accent outline with a 2px offset.
- Semantic HTML, one H1 per page and headings in order.
- Touch targets at least 44 by 44px on touch layouts.
- Check at 375, 768 and 1280px. No horizontal page scroll.
- On mobile, reconsider order and priority; do not only stack the desktop layout.

## 12. Implementation

- Define the values above as CSS variables or theme tokens. No stray hex, spacing or radius values in components.
- Reuse an existing component before creating one.
- Do not add a UI, icon, font or animation dependency without asking.

## 13. Workflow

**Before code**, show a short plan and wait for approval:
1. Who uses the page and its one main task
2. The real content available and what is missing
3. A small ASCII wireframe for desktop and mobile
4. The one memorable element
5. Anything in the plan that would suit any other product, and how it was changed

For a small fix to an existing screen, skip the plan and match what is there.

**Before finishing**, check:
- [ ] The main action is obvious at first glance
- [ ] Nothing from section 10 is present
- [ ] Only tokens from this file are used
- [ ] All relevant states exist
- [ ] Keyboard, contrast and all three widths work in both themes
- [ ] No invented facts or people
- [ ] One unnecessary element has been removed

Look at the page in a browser or screenshot if possible. If not, say it was not checked visually.