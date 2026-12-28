# Project notes for agents

## Before a massive visual overhaul goes live

Always archive the site it replaces. Before the PR is merged:

1. Take full-length screenshots of the live site (https://alexaspinall.dev), not a local build: desktop at 1440px wide in light and dark, and mobile at 390px wide.
2. Save them as WebP in `docs/history/<yyyy-mm-dd>-before-<what-changed>/`. Keep them out of `public/` and `src/`, so they never ship with the site.
3. Check them before saving. Scroll through the page first so lazy images and scroll animations have run, and make the window as tall as the page (with the header held at its normal height), otherwise the fixed dotted background stops after the first screen. Wait for the photo carousel to rest between slides.

Small tweaks don't need this. It's for redesigns where the page would look like a different site.

## Design

Design decisions live in `DESIGN.md`. Read it before changing how anything looks, and update it when a decision changes.
