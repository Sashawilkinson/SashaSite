# Build personal.html from the backpack prototype

Build a new page, personal.html, for my site. The design reference is design/personal-prototype/index.html in this folder. Open it in a browser to see how it behaves. Bring the design and all the content into my real site, and use my existing code style.

## Files
- Create personal.html, personal.css and personal.js. Link style.css first, then personal.css, so the page shares my body font, background colour and dotted grid. Do not change index.html, work.html or style.css, except to fix anything that breaks.
- Copy every picture from design/personal-prototype/img/ into images/personal/ and point the page at that folder. They are cut-outs (transparent background) of the photos on my old hotglue page. Album covers are al0.jpg to al22.jpg, in the same order as the album list.
- Reuse the header and nav from index.html (the SASHA WILKINSON name, the star, and the work and personal links). On this page, mark the personal link as current.
- Put every collage item in personal.js as one array of objects (picture, which pop-up it opens, its hover label, its desktop position and its phone position). Put every pop-up's content in a second object keyed by name. Render both from those, so I can add a new thing to my backpack by adding one object.

## Design system
- Background, font and dotted grid come from style.css: #ededed, Space Mono, and the dashed grid tile.
- Ink: #a8221a (my red) for the name, links and the "open my backpack" hint. Body text: #3b2a2a.
- Pop-up cards: olive #3e443a, sage #b6c2a4 for small text and buttons, cream #f3e9c9 for headings, #ecebe3 for paragraphs, and a 6px red offset shadow.
- Hover labels: grey boxes, background #a39b9a, text #7e1a12, radius 4px (same as the work page's story buttons).
- Headings and the hint: Pixelify Sans 700 from Google Fonts. Everything else: Space Mono.
- Placeholder boxes: dashed sage border, starting with "To write:".

## Page structure
1. Header, as on index.html.
2. Landing: only the backpack photo, big and centred, bobbing gently, with "open my backpack" under it. The backpack is a real button with aria-expanded.
3. Click the backpack: it shrinks to the middle and every item flies out of it to its place in the collage, one after another (about 45ms apart), with a slight overshoot. Clicking the backpack again packs everything back in.
4. Each item: hover or keyboard focus lifts it and shows its grey label. Click opens its pop-up beside it (a bottom sheet on phones). Close with the ×, Escape, or a click outside.
5. Items can be dragged to new places. A drag must not open the pop-up (use a 6px threshold).
6. Under 700px wide, use the phone positions and a taller collage (about 200vw).

## Pop-ups (copy the text exactly from the P object in the prototype)
- Earbuds: "On repeat", a sideways-scrolling shelf of all 23 albums with covers, scroll-snap, and ← → buttons plus arrow keys.
- Cat with headphones: "Now spinning", a spinning record with the first album's cover.
- Goldfish and its thought cloud: "Things on my mind", my cork board with the six sticky notes and pins.
- Water bottle: "Biking across Europe!" with images/BikeBoatSasha.png.
- Boarding pass: "London to Vancouver" with a little plane flying along a dashed line.
- Laptop: "Coding / building?" with the sticker notes. Link "Agora" to work.html.
- Book, shoes, snacks (apple, almonds, chocolate): text plus "To write" boxes.
- Star: spins when clicked, no pop-up.

## Rules
- Turn off all motion under prefers-reduced-motion.
- 44px tap targets, a visible focus outline, works at 360px wide.
- Do not invent content. Keep every "To write" box until I fill it in.
