# RAD Layer Webflow Site

CSS and JS for the RAD Layer landing page, served to Webflow via jsDelivr.
Hosted here because Webflow limits custom code to 50,000 characters per field.

## Webflow setup

Page settings → Custom code.

**Inside `<head>`**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;800&family=David+Libre:wght@400;500;700&family=Barlow+Condensed:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&family=Lexend:wght@400;500;600&family=Tinos:wght@400;700&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/ResponsiveAds/rad-layer-webflow@v1.0.1/rad.css">
<style>body{background:#000}</style>
<script>document.documentElement.classList.add('rl-js')</script>
```

**Before `</body>`**
```html
<script src="https://cdn.jsdelivr.net/gh/ResponsiveAds/rad-layer-webflow@v1.0.1/rad.js" defer></script>
```

These load `rad.css` and `rad.js` exactly as they are in the repo. jsDelivr compresses them when serving.

## Files

| File | Purpose |
|---|---|
| `rad.css` | Page styles |
| `rad.js` | Page animations and interactions |

## Updating CSS or JS

1. Edit `rad.css` or `rad.js` and commit.
2. Create a release with a new tag (e.g. `v1.0.1`).
3. In Webflow, update the version in both snippets above, then publish.

The live site only changes at step 3. To roll back, switch to the previous version.

## Images

- All images live in Webflow Assets → `rad-layer – used by code, do not delete`. Upload new ones there and paste the link where it's used.
- Embeds link to images directly. Images used by animations are listed in `RL.assets` at the top of `rad.js`.
- Don't delete images from the folder. Webflow may flag them as unused because only code references them.

