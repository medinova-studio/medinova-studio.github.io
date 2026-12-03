# طيح كاووو product assets

The landing page uses the two supplied artwork files in this directory:

- `1_Hero.webp`: the hero artwork.
- `OtherELementsOFLandingPAge.jpg`: the continuous artwork for sections 02–14.

The original files and filenames are preserved. The hero loads eagerly; the
long lower-page image loads lazily and is delivered through Next.js image
optimization.

## Folders

- `product/`: product imagery. `product-mockup.jpg` is used as the order
  confirmation thumbnail; `mockup-capsule-main.png` is the transparent
  mockup retained for future use.
- `lifestyle/`: optional supplied evening or relaxing lifestyle photography.
- `ingredients/`: optional supplied ingredient photos.
- `manifest.json`: maps available images to landing-page sections and records
  their dimensions and load behavior.

Keep any originals you add unchanged; do not fabricate product photography or
overwrite existing assets.

## Current asset dimensions

- `1_Hero.webp`: 1024 x 1536 px (portrait).
- `OtherELementsOFLandingPAge.jpg`: 1024 x 19739 px (single continuous image).
- `product/product-mockup.jpg`: 1024 x 1024 px (order confirmation thumbnail).
- `product/mockup-capsule-main.png`: 2048 x 2048 px (transparent mockup).
