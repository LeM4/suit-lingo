# Suit Lingo

A field guide to ordering a tailored suit in Vietnam: every part, term and option, sketched, with the Vietnamese words to say at the fitting.

Live at <https://lem4.github.io/suit-lingo/>.

## Develop

```
pnpm install
pnpm dev          # http://localhost:5174
pnpm typecheck
pnpm build        # dist/index.html
```

Vite 8 needs Node `^20.19` or `>=22.12`.

The build is one self-contained HTML file, so the guide can be saved to a phone and used offline in the shop.

## Publish

```
pnpm deploy:pages
```

This builds the guide and pushes the built file to the `gh-pages` branch, which GitHub Pages serves. `main` holds the source only.

## Notes

- The guide has two pages in one file: the guide itself, and a colour page at `#/colours`. Picking a cloth colour there shows complete outfits that go with it (shirt, tie, pocket square, shoes, and the jacket or trousers worn with another colour), drawn on the suit chosen in the guide. Hash routing keeps the build a single offline-capable file.
- Sketches are parametric SVG components in `src/sketches/`. Every option thumbnail and the live preview are drawn from the same code, so adding an option means adding it to `src/data/options.ts` and teaching the sketch to draw it.
- Sketches take their colours from `--sk-*` CSS variables. `src/components/ColouredSuit.tsx` sets them, so any sketch placed inside it is drawn in the chosen cloth, lining and button colours, with the chosen shirt, tie and shoes.
- Ready-made styles (mandarin collar, smoking, 1930s pinstripe, Neapolitan soft tailoring and so on) are presets over the same options, in `src/data/styles.ts`. Colour and outfit advice is in `src/data/colours.ts`.
- Cloth swatches in `src/sketches/Weave.tsx` are generated from the weave structure and thread colour order, not drawn.
- Vietnamese terms are only shown where a Vietnamese tailoring source confirms them. Sources are listed in the page footer.
- Photographs in `src/assets/` are generated illustrations.
