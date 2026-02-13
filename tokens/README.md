# Landmark Design Tokens

This folder contains the initial token foundation for Angular component work, based on the mapped Figma variable structure.

## Structure

- `src/primitives.json`  
  Raw values (color, spacing, radius, typography, effects, sizing).

- `src/semantic.json`  
  Meaning-based aliases that map onto primitives.

- `src/components.json`  
  Component-level tokens (button, pill, input, layout) that consume semantic and primitive tokens.

- `dist/tokens.css`  
  CSS custom properties ready to import into Angular styles.

- `dist/tokens.scss`  
  SCSS maps/variables for Sass-based theming and utility mixins.

- `dist/tokens.ts`  
  Type-safe TypeScript token exports for runtime use in Angular code.

## Recommended Angular usage (later)

1. Import `dist/tokens.css` once in global styles.
2. Reference CSS variables in component styles (`var(--lm-color-text-body)`).
3. Use `tokens.ts` for typed logic where style values are needed in TS.
4. Keep new component tokens in `src/components.json` and regenerate dist outputs.

## Naming approach

The hierarchy follows:

- foundation/primitives -> semantic -> component

This mirrors the current Figma variable model and keeps tokens scalable as components grow.
