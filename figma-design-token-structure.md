# Atom Design System - Figma Variable and Token Structure

Source file: `https://www.figma.com/design/5BMUgnCVvPf8TNxIo88qP3/Atom-Design-System?node-id=2252-8277&p=f&t=nMs34fPFDfLT5Jgz-0`

## What was analyzed

Variable definitions were sampled from multiple nodes in the file, including:

- `Pill v1.2` status chips (alert/warning/success usage)
- Button instances
- Large page templates (`wizard page 1440`)
- Intro/marketing frames

This produced a clear view of how tokens are organized and reused across UI layers.

## Token taxonomy (observed)

The variable naming follows a multi-layer token model:

1. Primitive/foundation tokens  
   - Examples: `Greys/a0`, `Greys/a10`, `Theme/Accent`
   - These appear as raw color/value sources.

2. Semantic tokens  
   - Text: `Text/Header`, `Text/Body`, `Text/Body light`
   - Status: `Status/Alert/*`, `Status/Warning/*`, `Status/Success/*`
   - Background/line: `Backgrounds/White`, `Line/Default`
   - These encode meaning rather than component ownership.

3. Typography tokens  
   - Examples: `Headers/h1`, `Headers/h2`, `Headers/h3`, `Body text/Default`, `Body text/SemiBold`, `Display/Display text`
   - Font and size are grouped into reusable text style tokens.

4. Layout and shape tokens  
   - Spacing scale: `Spacing/Spacing x3`, `x4`, `x6`, `x8`, `x13`, `x20`, plus `spacing x11`
   - Radius: `Input/Radius`, `Radius/Corner-radius-large`, `Button/Structure/Radius`
   - Effects: `lifted shadow`

5. Component-scoped tokens  
   - Button tokens: `Button/Padding-L-R`, `Button/Padding-button-Icon`, `Button/Button-Input/Height`, `Button/Button-Input/Minimum-width`
   - These define component internals while still consuming semantic/foundation values.

## Connection model between tokens

The structure appears to follow this dependency pattern:

`Foundation -> Semantic -> Component -> Screen composition`

Examples from observed usage:

- `Theme/Accent` drives primary action surfaces (button background color).
- `Greys/a0` is reused where a neutral white surface/text token is needed.
- `Status/*/Block`, `Status/*/Tint`, and `Status/*/Text` are bundled and consumed together in status pills and status rows.
- Typography tokens (`Headers/*`, `Body text/*`) are applied directly to text elements, while semantic color tokens (`Text/*`) provide readable color pairing.
- Spacing and radius tokens are shared in higher-level templates (`wizard page 1440`) and controls, enforcing consistent rhythm and geometry.

## Key variable groups and relationships

### Status family

- `Status/Alert/Text`, `Status/Alert/Tint`, `Status/Alert/Block`
- `Status/Warning/Text`, `Status/Warning/Tint`, `Status/Warning/Block`
- `Status/Success/Text`, `Status/Success/Tint`, `Status/Success/Block`

Relationship pattern:

- `Block` = strong surface/badge fill
- `Tint` = soft background state
- `Text` = readable foreground on corresponding state background

### Text and typography

- Semantic color: `Text/Header`, `Text/Body`, `Text/Body light`
- Type styles: `Headers/h1/h2/h3`, `Body text/Default`, `Body text/SemiBold`, `Display/Display text`

Relationship pattern:

- Typography token controls font metrics.
- Semantic text color token controls legibility/contrast by context.

### Button system

- Structure tokens: height, min width, horizontal padding, icon padding, radius
- Theme token: accent color
- Text style token: semibold body text

Relationship pattern:

- Component-specific dimensions + shared semantic/foundation color and type tokens.

## Design token architecture summary

The token system is modular and scalable:

- Foundation values are abstracted from component implementations.
- Semantic naming is used heavily for portability across contexts.
- Component-level tokens exist where local constraints are needed (especially buttons).
- State models are consistent across alert/warning/success variants.
- Screen-level frames reuse spacing, radius, and typography tokens to keep visual consistency.

## Notes

- The variable tooling exposed applied token definitions by selected nodes; this was enough to map the dependency model and naming conventions.
- If needed, a next pass can produce a strict machine-readable inventory (CSV/JSON) of every discovered token name grouped by category.
