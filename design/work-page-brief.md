# Build work.html from the prototype

Build a new page, work.html, for my site. The design reference is design/work-prototype.html in this folder. Open it in a browser to see how it behaves. Bring the design and all the content into my real site, and use my existing code style.

## Files
- Create work.html, work.css and work.js. Link style.css first, then work.css, so the page shares my body font, background colour and dotted grid. Do not change index.html or style.css, except to fix anything that breaks.
- Reuse the header and nav from index.html (the SASHA WILKINSON name, the star, and the work and personal links). On this page, mark the work link as current.
- Put all story content in work.js as one array of objects, and render the cards from that array. That way I can add a story by adding one object.

## Design system
- Background, font and dotted grid come from style.css: #ededed, Space Mono, and the dashed grid tile.
- Ink: #a8221a (my red) for headings, rules, stat chips and the timeline. Body text: #3b2a2a.
- Banner: dark olive #3e443a with sage text #b6c2a4 and a cream highlight #f3e9c9. If it clashes with the home page's #7d5c5c ticker, try that colour for the banner instead and tell me which looks better.
- Headings: Pixelify Sans 700 (from Google Fonts) for role names and big pull-quotes. Space Mono for everything else.
- Grey story buttons: background #a39b9a, text #7e1a12, radius 4px.
- Stat chips: 1.5px red outline, 13px text, small radius.
- Placeholder boxes: dashed grey border, starting with "To write:".

## Page structure
1. Header: the hand-drawn starburst next to a huge "work" title, then a short intro line.
2. Full-width olive banner reading "My work as a..." with role buttons (all of it, community builder, designer + marketing, educator, learner + researcher) and a view toggle (chapters / the thread).
3. Chapters view: four columns divided by 3px red rules. Use grid repeat(auto-fit, minmax(270px, 1fr)), so the columns wrap instead of running off the screen. Each column has: role name, place (Agora, Aahana's, Ages 5 to adult, UCL), one italic "soul" line, stat chips, then story cards.
4. Thread view: one vertical red line with every story in time order, alternating left and right, with a diamond marker on the line. "Pivot" quotes (the "I wondered..." moments) sit on the line between stories in an outlined box. On a phone, put the line on the left and stack the cards.
5. Manifesto band in olive: "And that is exactly what I want to do." with four goals in a row.
6. Footer.

## Interactions
- Role button: fills the banner text ("My work as an educator"). In chapters view, only that column shows, wider. In the thread view, other roles fade to 28% opacity. "All of it" resets.
- Story card: hovering (or keyboard focus) slides open a one-line teaser and gives a 4px red offset shadow. Clicking opens the full story with a smooth height animation (grid-template-rows 0fr to 1fr), and the + turns into an ×. Use real button elements with aria-expanded.
- Remember the chosen view in localStorage.
- Starburst spins slowly. Turn off all motion under prefers-reduced-motion.
- Keep it accessible: 44px tap targets and a visible focus outline. It must work at 360px wide.

## Content
Copy every story, stat, pivot and teaser exactly as written in the S array in design/work-prototype.html, and keep the "To write" placeholders for Agora and the research story. Do not invent content.
