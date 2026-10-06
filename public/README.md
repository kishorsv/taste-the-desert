# Assets — Taste the Desert

All visuals currently shipped with this project are **original SVG + CSS art** generated for this
build (no third-party or reference-site assets are used). Real photography / film can be dropped
in at any time using the structure below.

```
public/
  images/     stills (hero poster, section stills, editorial images)
  videos/     cinematic loops (mp4 / webm) — keep the poster images here too
  textures/   grain, dust, haze, displacement maps
```

## Swapping in real media

### 1. Hero
`src/data/content.ts` → `hero.media`:

```ts
media: {
  video: null,            // e.g. '/videos/hero.mp4'
  videoWebm: null,        // e.g. '/videos/hero.webm'
  poster: null,           // e.g. '/images/hero-poster.jpg'
}
```

When `video`/`webm` are set the hero renders a `<video autoplay muted loop playsInline>` layer
behind the SVG art, with `poster` as the fallback frame. When `poster` is set on its own the hero
renders a still image layer instead. Leaving all three `null` keeps the pure SVG/CSS scene.

Videos are only mounted above the `md` breakpoint so phones never download a large file.

### 2. Section stills
Each section accepts an optional `image` in `src/data/content.ts` (`origin.image`,
`story.stages[].image`, `horizontal.items[].image`, `ingredients.items[].image`, …). When present the
SVG art layer for that panel is swapped for a `<picture>` element.

## Recommended specs

| Asset            | Format                    | Size             |
| ---------------- | ------------------------- | ---------------- |
| Hero video       | MP4 (H.264) + WebM (VP9)  | ≤ 6 MB, ≤ 12 s   |
| Hero poster      | AVIF → WebP → JPG         | 2400 × 1400      |
| Section stills   | AVIF → WebP → JPG         | 2000 × 1250      |
| Grain / textures | PNG or WebP, tileable     | 512 × 512        |

Always keep a poster image for every video so the first paint is never blank.
