# ClearLabel (Snap SPECS AR Lens)

**Hands-free grocery label reader & high-contrast focus outline for presbyopia, hyperopia, and astigmatism — built for *Learn AR with SPECS (Round 2)*.**

## Why AR Glasses?
When shopping at a market with both hands full (carrying a basket or holding an item), digging out reading glasses or juggling a smartphone camera to zoom in on tiny ingredient labels is awkward and tiring.

**ClearLabel** keeps both hands free and places information directly in the real-world space beside the product:
- **High-Contrast Target Outline**: Highlights the product currently in your central gaze with a bright yellow outline so shoppers with blurred vision or astigmatism can immediately isolate what they are looking at.
- **Hands-Free Subtle Double-Nod (or Backup `Read` Button)**: Gently nodding down twice (without bowing or speaking out loud in a quiet aisle) — or pinching the `Read` button in Lens Studio Preview — opens a large, high-contrast label panel right beside the package.
- **Zero Clutter When Looking Away**: As soon as your gaze turns away horizontally (`±10°`), both the outline and detail panel disappear cleanly — while vertical head/eye movement never accidentally dismisses an open label.

## Key Features Implemented
- **Centered 2-Tier Virtual Market Shelf**: Real-scale (cm) grocery display stand at `~110 cm` in front of the user with shelf rails, price tags, muted neighboring packages, and the centered target product (`Oat Crackers`).
- **Additive-Display Ready UI (`24 × 20 cm`)**: Enlarged typography using `UIKit`, dark-transparent backdrop optimized for SPECS' optical see-through additive display, and bright yellow emphasis on critical **`Allergens`** and **`Expiry`** lines.
- **Quiet Micro-Nod + Horizontal Gaze State Machine (`Assets/Scripts/ClearLabelMain.ts`)**:
  - Horizontal focus window: `±10°` (vertical gaze/nod movement keeps the open label visible)
  - Subtle double-nod trigger: `2.0°` downward dip + `1.5°` upward return, twice within `3.0 s`
  - Backup `Read` UIKit button (`12 × 6 cm`) for single-pinch / mouse-click interaction and automated LEAF testing.

## Project Structure
- `ClearLabel.esproj` — Lens Studio `5.25.1` SPECS project
- `Assets/Scene.scene` — Centered market shelf, `Oat Crackers` carton, yellow outline, `Read` button, and detail panel
- `Assets/Scripts/ClearLabelMain.ts` — Horizontal-only `±10°` gaze focus & peak/valley double-nod controller
- `Assets/Scripts/ClearLabelReadUI.ts` — UIKit `Read` backup button controller
- `Assets/Scripts/ClearLabelDetailUI.ts` — `24 × 20 cm` high-contrast world-space FlexLayout label panel
- `Assets/Tests/` — LEAF automated preview test scenarios (`ClearLabelStartupScenario.ts`, `ClearLabelReadScenario.ts`, `ClearLabelLookAwayScenario.ts`)
- `devpost/design-brief.md` — Official `plan-lens` design brief, verification notes, and iteration log

## Running in Lens Studio Preview
1. Open `ClearLabel.esproj` in **Lens Studio 5.25+** (`SPECS` target).
2. In the **Preview** panel, select `Plane` (or an indoor space) and press **`↻` (Reset Lens)**.
3. **Click `Read`** (left-click = pinch) or **right-drag up/down gently twice** within 3 seconds to open the enlarged `Oat Crackers` detail panel.
4. **Right-drag left/right (`>10°`)** to verify both the yellow outline and label panel hide automatically, then return to center.

## Verification Summary
- **Logic proven (Lens Studio Interactive Preview & LEAF)**:
  - `clearlabel-startup`: Product, yellow outline, and `Read` button visible at startup; detail panel starts hidden.
  - `clearlabel-read`: Clicking `Read` reveals `Oat Crackers`, `Ingredients`, `Origin`, `Allergens`, and `Expiry` next to the product.
  - `clearlabel-look-away`: Turning gaze away hides both outline and detail panel; returning restores the outline.
  - Subsequent horizontal-only gaze (`±10°` yaw) and micro-nod (`2.0° / 1.5°`) adjustments in `ClearLabelMain.ts` plus reliable `FlexLayout` refresh in `ClearLabelDetailUI.ts` verified cleanly in TypeScript compilation.
- **Feel unproven (requires physical SPECS hardware)**:
  - Real-world label OCR up to 2 m, bright store lighting contrast, long-session comfort, and walking micro-nod false-positive tolerance.
