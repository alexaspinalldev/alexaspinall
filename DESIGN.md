# Design

Panels and cards floating over a fixed dotted background, in white or dark blue, with blue and amber accents. Tokens live in `src/styles/global.css`.

## Colour

- The favicon and `public/og.jpg` (the link preview) are both crops of the dark header sheen. Remake them if the header changes.
- Dark is the default for every new visitor, whatever their device is set to. The knob switches to light, and the choice is remembered.
- In dark mode everything shares one navy hue: the dotted backdrop is the darkest and most muted, and the panels and cards sit a step lighter. `surface` is for panels and cards, `band` for hovers.
- Text is `ink`, or `ink-soft` for the About Me text, blurbs and meta.
- `brand-amber` is the contact colour, always with dark text (white on amber fails contrast).
- `brand-blue` is for underlines and focus rings.
- The hero panel carries a diagonal sheen (`hero-sheen`) with still film grain over it, behind the text. It's the only gradient surface apart from the social links and theme knob.
- `navy` is the footer in both themes. Add `.on-dark` to dark regions so focus rings turn white.

## Type

- Eurostile Extended Bold for headings, through the `heading` utility. In capitals everywhere except project card titles, which are Eurostile in title case.
- Montserrat for everything else, at 400 to 600. It runs wide, so body copy is 16px, the About Me text 15px and card blurbs 14px.

## Signature

The two-tone underline: `.u-blue` on the first part of a heading, `.u-amber` on the rest.

## Layout

- Section headings sit 24px above their content, the same as the gap between project cards. The timeline gets 44px, to leave room for its line.
- `edge` is the one page gutter, so every section shares a left and right edge.
- Content sits on cards with barely rounded corners, like pressed metal: 4px on the About card, photo window and contact dialog, 2px on the smaller pieces (project cards, form fields, Send button). The header panel and footer stay square. Only the social links, theme knob and timeline dots are round.
- Cards use `stamped`: a soft inset shadow like pressed sheet metal, dark in light mode and pale in dark mode, identical on all four sides. Flat face, no border, no directional light.
- Images sit inside their card with a margin around them, never edge to edge, sunk in with the `photoWell` inset shadow. Project card images get 12px.
- Experience is the exception: a timeline of connected dots straight on the backdrop, newest first, with the current one in amber and its line carrying on upwards.
- The name leads the header. No large photos of Alex: the carousel shows one at a time.

## Motion

- On load the name fades in from the left, then the job title. The skill wheel starts blank and rolls its first logo in after them.
- The hero sheen tilts up to 8° either way, following the mouse across the header, and eases back to 115° when it leaves. The grain stays still.
- Each section below the header fades in once, the first time it's scrolled to. The footer doesn't.
- Social links open out to show their label on hover or keyboard focus. The footer repeats them in the same order as plain white icons, after a contact button whose label always shows.
- The theme switch is a vintage hi-fi knob: ridged black grip, spun aluminium cap, printed scale with the selected end in amber. The grip and pointer turn; the highlights and shadow stay still.
- Skills sit under the end of the name, on a wheel that turns like a revolver's barrel. One is in focus, with the previous and next peeking in, dimmed. Hold the pointer on it for a second and the logo's name fades in underneath. Logos sit 45° apart however many there are. They come from `simple-icons`, or `src/assets/images/skills` if it doesn't have one; edit the list in `skillBanner.astro`.
- The photo carousel is sunk into its card with an even inset shadow. The photos themselves stay untouched: no grain, fading or film-strip props.
- It changes every 5 seconds. It and the wheel hold still on hover.
- Under reduced motion nothing plays by itself, and the skills show as a static set.
