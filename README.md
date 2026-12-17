# SCDH UI Components

A modern, accessible UI component library for library contexts and web applications. Developed at the **Service Center for Digital Humanities (SCDH)** at the University of Münster.

With the integration of **Design Tokens** (compatible with Penpot) and **Tailwind CSS**, this library provides a highly flexible foundation for consistent user interfaces.

## 📦 Components

The library consists of base components, SCDH-specific components, and **Composites** (aggregations of multiple components that demonstrate how they work together).

### Base Components

These components live in [`src/components/ui/`](src/components/ui/) and form the fundamental building blocks:

| Component | Description |
| --------- | ------------ |
| `Accordion` | Collapsible content sections; `layout="split"` shares a column's height between the open sections, `muted` adds a grey content background. |
| `Badge` | Small status or label elements. |
| `Button` | Buttons in various variants. The `icon` variant is a borderless icon-only button in three sizes: `icon` (36 px, 24 px icon), `icon-sm` (28 px) and `icon-xs` (24 px); `aria-pressed` shows it as selected. |
| `Card` | Container for grouped content. |
| `Checkbox` | Multi-select field. |
| `Field` | Form field with label, description, and error state. |
| `Input` | Single-line input field. |
| `Label` | Label for form elements. |
| `Popover` | Small floating panel that opens on click (`PopoverTrigger`, `PopoverContent`), 200 px wide, below its trigger and flush with its left edge (e.g. the annotations of a passage in the reading text). Inside a `PopoverBoundary` it stays within that area (every `View` sets one around its content); otherwise it keeps 24 px from the screen edges. |
| `RadioGroup` | Group of single-select fields. |
| `Select` | Dropdown selection. |
| `Separator` | Visual divider. |
| `Sheet` | Side overlay panel (e.g., for mobile navigation). |

All base components above are exported from the package entry. The base `tree-view.tsx` is intentionally **not** exported; use the SCDH `TreeView` instead.

### SCDH Components

These components live in [`src/components/ui/scdh/`](src/components/ui/scdh/) and are tailored to the requirements of library and digital humanities systems:

| Component | Description |
| --------- | ------------ |
| `TreeView` | Hierarchical representation of collections or classifications (SCDH variant with custom icons and defaults). |
| `PageView` | Standardized layouts for detail and list views. |
| `SearchBar` | Optimized search fields for library portals. |
| `Facet` | A single facet for filtering search results. |
| `ListItem` | List entry with tags and actions. |
| `Header` | Header with logo and title (`HeaderLogo`, `HeaderTitle`). |
| `Menubar` | Navigation bar (`MenubarItems`, `MenubarItem`, `MenubarActions`). |
| `Sidebar` | Sidebar with header and content (`SidebarHeader`, `SidebarToggle`, `SidebarContent`). Collapsed, it disappears completely; `SidebarTrigger` (placed next to the page title) brings it back, `SidebarProvider` shares the state. |
| `Footer` | Footer. |
| `NavMenu` | **Prototype.** Main menu with sub items (mobile drawer): the label leads to the item's page, the arrow next to it expands the sub items. `NavSubmenu` shows the sub items of one main item as a column (desktop), `NavMenuItem` is a single row. |
| `EntryList` | List of entries in a card (e.g. "Alle Briefe" in the sidebar) with the selected entry on grey and a blue edge. Entries are buttons or links; controlled or uncontrolled selection. |
| `Pager` | Compact navigation for swipeable pages: arrows plus a progress bar (tap to jump). Does not swipe itself. |
| `AnnotationToggle` | Switches the annotations of one entity in the reading text on and off. A bar on the left shows the state in the colour of the `category` (`person` yellow, `place` blue, `organisation` pink); `variant="header"` is the bold switch for a whole category. |
| `AnnotationToggleGroup` | The switches of one category (e.g. "Personen"): a header switch for the whole category above one `AnnotationToggle` per entity, each with a small link to its register entry. The header is on only when every entity is on. Inside an `AnnotationProvider` the groups share its selection; otherwise use `value` + `onValueChange`. |
| `AnnotationMark` | A passage of the reading text that refers to a register entity. While the entity is switched on, it is highlighted in the colour of its category and opens a `Popover` with the entity and its register link; otherwise it is plain text. |
| `AnnotationProvider` | Shares which entities are switched on between the `AnnotationToggleGroup`s and the `AnnotationMark`s, e.g. around a `ViewController`, so that a switch applies to all views at once. |
| `View` | One view of a document: fixed header with mode selection (e.g. reading text, TEI source, facsimile) above its own scrolling content. With `headerless` the content brings its own header rows and scrolling (e.g. a split `Accordion` with "Metadaten" and "Entitäten"). |

### Composites

Composites bundle multiple components into a cohesive, reusable building block:

| Composite | Description |
| --------- | ------------ |
| `FacetSearch` | Complete faceted search: combines `SearchBar`, `Facet`, and `ListItem` with a search service (`SearchServiceProvider`, `useSearchService`, `useSearchFacets`). |
| `AppLayout` | Complete app layout: combines `Header`, `Menubar`, `NavMenu`, `Sidebar` and `Footer`. On desktop the sub items of the current main item appear in a submenu column on the left. On mobile the header shows the title only, the menu button and actions sit in the menubar; the menu button opens the `NavMenu` as a drawer below the menubar. The sidebar has a header with a collapse toggle and the optional `sidebarTitle` (state via `sidebarCollapsed` / `defaultSidebarCollapsed`) and on mobile is an overlay below the menubar; with `fillViewport` the layout fits the viewport so only the content scrolls. |
| `ViewController` | Arranges `View`s side by side and holds their state (open views, active view; `useViewController`). Up to 3 views can be open next to the pinned "Metadaten" (`canAdd`). Fits as many of them (320–600px) next to "Metadaten" (200–300px, half a view) as its width allows and centres them once all are at their maximum; views that do not fit are reached with a `Pager`. Below 601px (24px padding included) it shows one view at a time and the views are swiped. |

---

## 🧑‍💻 For Developers: Contributing

### Prerequisites

- **Node.js** (current LTS version)
- **pnpm** (recommended, see [pnpm.io/motivation](https://pnpm.io/motivation))

Installing pnpm:

```bash
# Linux / macOS
curl -fsSL https://get.pnpm.io/install.sh | sh -

# Windows (PowerShell)
Invoke-WebRequest https://get.pnpm.io/install.ps1 -UseBasicParsing | Invoke-Expression
```

### Setting up the development environment

```bash
# Install dependencies
pnpm install

# Start Storybook (interactive development environment)
pnpm run storybook
```

Then open <http://localhost:6006> to see the components.

### Useful scripts

| Command | Description |
| ------ | ------------ |
| `pnpm run storybook` | Starts Storybook with Hot Module Replacement. |
| `pnpm run build` | Builds the NPM package (library build) into `dist/`. |
| `pnpm run build:app` | Builds the demo app. |
| `pnpm run lint` | Runs ESLint. |
| `pnpm test` | Runs the Vitest tests (including Storybook interaction tests). |
| `pnpm tokens:build` | Transforms and integrates design tokens (see the Design section). |

### Storybook & tests

Each component has a `.stories.tsx` file in [`src/stories/`](src/stories/). These define the various states (stories) of the component. Changes are immediately visible in Storybook via Hot Module Replacement.

In addition, we use **Play functions** in the stories to automatically simulate complex user interactions. These interaction tests are run via **Vitest**:

```bash
# Run all tests
pnpm test

# Test a specific file
pnpm test path/to/file.stories.tsx
```

For more details, see [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 🚀 For Users: Using the NPM package

This repository is the basis for an **NPM package**. You can use the components directly in your own app.

### Installation

```bash
pnpm add @scdh_muenster/ui-components
```

### Importing styles

Import the compiled styles in your app entry point:

```ts
import '@scdh_muenster/ui-components/styles.css'
```

> **Dark mode (since 0.4.0):** `dark:` utilities follow the `.dark` class (`@custom-variant dark (&:where(.dark, .dark *))`), not the operating system setting. Add the `dark` class to a parent element (usually `<html>`) to enable them. Previously, `dark:` classes reacted to `prefers-color-scheme`.

### Using with your own Tailwind 4

If your app already compiles its own Tailwind 4, import the raw theme instead of the precompiled bundle. `theme.css` contains only the design tokens, fonts and base styles – no `@import "tailwindcss"` – so your app ends up with a single Tailwind build and a single Preflight:

```css
/* src/index.css */
@import "tailwindcss";
@import "@scdh_muenster/ui-components/theme.css";
@source "../node_modules/@scdh_muenster/ui-components/dist/index.mjs";
```

`@source` makes Tailwind scan the library bundle (the path is relative to the CSS file), so the classes used by the components are generated in your build. Utilities you use in your own code, such as `bg-scdh-blue-500`, are picked up by Tailwind's normal scanning of your app.

#### What `theme.css` changes globally

The theme is **not namespaced**. Importing it makes your whole app use the SCDH design tokens:

- **Tailwind defaults are replaced:** the colour scales `blue`, `red`, `green`, `pink`, `yellow`, `violet`, `rose` plus `white` and `black`, the font-size scale (`text-sm` is 10px, not 14px), and the spacing keys of the token set (e.g. `p-100` is 8px).
- **shadcn variable names are defined:** `--background`, `--foreground`, `--primary`, `--border`, … as HSL channel triples (e.g. `0 0% 9%`), with `--color-primary: hsl(var(--primary))` etc. If your app has its own shadcn theme (often `oklch(...)` values), the two definitions collide: the import order decides which one wins, and mixing the formats produces invalid colours. Use one theme per app.
- **Base styles are set:** `* { border-color }`, `body` font, background and text colour, and `cursor: pointer` on enabled buttons (Tailwind 4 no longer does that itself; `cursor-*` utilities still override it).
- **`dark:` follows the `.dark` class** (see the dark-mode note under *Importing styles*). If you define your own `@custom-variant dark`, put it **after** the `theme.css` import – the last definition wins.

### Using components

Both the base components (`Button`, `Badge`, `Card`, …) and the SCDH components (`SearchBar`, `TreeView`, `FacetSearch`, …) are imported from the package entry:

```tsx
import { useState } from 'react'
import { Button, Badge, SearchBar } from '@scdh_muenster/ui-components'

export function MyApp() {
  const [query, setQuery] = useState('')

  return (
    <div>
      {/* Base components */}
      <Button>Let's go</Button>
      <Badge>New</Badge>
      {/* SCDH component */}
      <SearchBar value={query} onChange={setQuery} onSubmit={(value) => console.log(value)} />
    </div>
  )
}
```

> **ViewController (since 0.6.0):** `closable` is on by default: views that can be closed (not pinned, more than `minViews` open) show a close button. Pass `closable={false}` to keep the previous behaviour.

> **ViewController (since 0.6.0):** the layout follows the width of the controller itself, not the screen size, and the column widths are fixed in the component. Therefore `visibleViews` (`ViewController`), `size` (`ViewState`) and `defaultSize` / `minSize` (`View`) are gone – remove them where you pass them. At most 3 views can be open next to the pinned "Metadaten": check `canAdd` (e.g. to disable an "add view" button); `addView` returns `undefined` when no view can be added. Place the controller where its width is set from outside (a block, a `flex-1` or `1fr` area), not in a container that shrinks to fit its content.

### Notes

- The library uses **Tailwind CSS 4** with CSS-first theme configuration. No consumer-side Tailwind config preset is required.
- `react` and `react-dom` are **peer dependencies** and must be present in your app (version `^18` or `^19`).
- The precompiled styles are provided via `@scdh_muenster/ui-components/styles.css`; the raw theme for your own Tailwind build via `@scdh_muenster/ui-components/theme.css`.

---

## 🎨 For Designers: Design guidelines

### Tailwind

The library uses Tailwind CSS 4 with **CSS-first theme configuration**. The theme variables are defined in [`src/theme.css`](src/theme.css) via `@theme inline` and exposed as utility classes:

```css
@theme inline {
  --color-scdh-blue-500: hsl(var(--scdh-blue-500));
}
```

In code, you then use the generated utility classes:

```tsx
<button className="bg-scdh-blue-500 text-white rounded-lg px-4 py-2">
  Action
</button>
```

No separate Tailwind config file is needed – everything runs through the CSS variables in `theme.css`.

### theme.css and styles.css

[`src/theme.css`](src/theme.css) is the **single source of truth** for the design system. It contains:

- `@import "tw-animate-css"` and the `dark` custom variant (no `@import "tailwindcss"`)
- `@theme inline` mappings (CSS variables → Tailwind utilities)
- `@font-face` definitions (e.g., `Metawebpro`, `WWU Symbol`)
- `@layer base` with `:root` and `.dark` variables (colors, radii, etc.)

> ⚠️ **Important:** `src/theme.css` is automatically generated by `design_system/scripts/integrate-tokens.ts` and must **not** be edited manually – changes will be overwritten. Instead, edit [`src/styles.template`](src/styles.template) (base styles and shadcn/ui configuration).

[`src/styles.css`](src/styles.css) is hand-written (three lines): it imports `tailwindcss` and `theme.css` and is the entry for the precompiled bundle (`dist/styles.css`), Storybook and `src/index.ts`. The build ships `theme.css` raw as `dist/theme.css` together with `dist/assets/fonts/`.

### PenPot import

The importer from a design system tool (currently **PenPot**) lives in the [`design_system/`](design_system/) directory. Here's how the import works:

1. **Export tokens:** Export your design tokens from PenPot as a JSON file.
2. **Place the JSON:** Save the file as `tokens.json` in [`design_system/input/`](design_system/input/).
3. **Run the build script:**

   ```bash
   pnpm tokens:build
   ```

   This runs two scripts:
   - `tokens:transform` (`design_system/scripts/transform-tokens.ts`): Converts the tokens into CSS variables and Tailwind theme variables.
   - `tokens:integrate` (`design_system/scripts/integrate-tokens.ts`): Integrates the generated tokens into `src/theme.css`.

4. **Result:**
   - The generated CSS variables land in [`design_system/output/generated-tokens.css`](design_system/output/generated-tokens.css).
   - The Tailwind theme variables are written into `src/theme.css`.

5. **Verify:** Check the changes afterwards in Storybook.

### What to keep in mind for the components

- **Styling via Tailwind classes:** Components are styled with Tailwind utility classes, not their own CSS files.
- **`cn()` utility:** Use the `cn()` function from [`src/lib/utils.ts`](src/lib/utils.ts) to combine classes intelligently and avoid conflicts.
- **Accessibility:** The components are based on proven patterns (including **Radix UI**). Keep the underlying ARIA attributes and keyboard navigation intact.
- **Design tokens:** Use central tokens (e.g., `bg-scdh-blue-500`) instead of hardcoded colors to keep the design consistent.
- **Maintain stories:** Every new or changed component should have a `.stories.tsx` file in [`src/stories/`](src/stories/) so the component is documented and tested in Storybook.
