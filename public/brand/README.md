# Brand assets

Derived from the artwork ASCND supplied in `_source-assets/`. **No logo
geometry, proportion or colour has been altered**, in line with the brief's
instruction to use the original logo exactly as provided.

## What was done

The supplied files (`Logo.png`, `3.png`, `4.png`) are RGB PNGs with a solid
black backdrop and no alpha channel. Placed on the site's `#050505` matte
black they would show as faintly visible black rectangles, and they could not
sit on any other surface.

So each was processed once, by `_source-assets/make-brand-assets.py`:

1. **Black keyed to alpha.** `alpha = max(r, g, b)`, then the colour is
   un-premultiplied (`rgb × 255 / alpha`) to recover its full value. Because
   the artwork is a bright gradient on pure black, this is lossless for every
   lit pixel and gives clean antialiased edges.
2. **Trimmed** to the artwork's bounding box.
3. **Cropped**, in two cases, along empty rows between elements — the
   wordmark and the A-mark are exact sub-regions of the supplied file, not
   redrawn.

No scaling, recolouring, re-spacing, glow, shadow or outline was applied.

## The files

| File | Source | Contents |
| --- | --- | --- |
| `ascnd-lockup.png` | `Logo.png` | Full lockup: mark │ ASCND + "BUILT TO ELEVATE" |
| `ascnd-logo-horizontal.png` | `Logo.png` | The same lockup with the tagline row cropped off — used in the header and footer, where the tagline would render below legibility |
| `ascnd-wordmark.png` | `3.png` | Wordmark only |
| `ascnd-stacked.png` | `4.png` | Mark above wordmark |
| `ascnd-mark.png` | `4.png` | The angular A on its own |
| `icon-512.png`, `icon-32.png`, `apple-icon.png` | `ascnd-mark.png` | Favicon and touch icon — the mark centred on matte black |

## Where each is used

- **Site header** — `ascnd-logo-horizontal.png`
- **Site footer** — `ascnd-logo-horizontal.png`
- **Laptop screen in the hero** — `ascnd-mark.png` + `ascnd-wordmark.png`
- **About page, founder card** — `ascnd-mark.png`
- **Open Graph card** — `ascnd-logo-horizontal.png`, embedded at build time
- **Favicon / PWA icons** — `icon-*.png`, `apple-icon.png`

## If you have the vectors

SVG originals would be sharper at every size and far smaller than these PNGs
(the wordmark is ~290 KB). Drop them in here and update the three components
listed above. Regenerate the favicons from the SVG at the same time.

## Regenerating

```sh
python -I _source-assets/make-brand-assets.py _source-assets public/brand
```
