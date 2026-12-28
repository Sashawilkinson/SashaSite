// ---------- Content ----------
// To add a story, add one object to STORIES.
//   r      = which role it belongs to (a key of ROLES)
//   n      = its place on "the thread" (time order: 1 = earliest; decimals like 4.5 squeeze one in between)
//   pivot  = optional "I wondered..." line shown on the thread just before this story
//   t      = title, when = time, tease = one-line teaser, b = the full story (HTML)

const ROLES = {
    community: {
        name: "Community Builder",
        logo: { src: "agora-logo.webp", alt: "Agora Cafe logo: a red apple held by two hands" },
        where: "Agora Cafe",
        link: { href: "https://www.instagram.com/agoracafeubc/", text: "@agoracafeubc on Instagram" },
        soul: "My project child.",
        // photos = pictures shown at the bottom of the column, side by side
        photos: [
            { src: "agora-dinner.webp", alt: "Volunteers in Agora aprons serving food from big pots at a busy community dinner", caption: "Community dinner" },
            { src: "agora-reopen.webp", alt: "The closed shutters of Agora Cafe under its sign, with a cardboard sign reading Want Agora open? Volunteer, and the @agoracafeubc handle", caption: "Calling for volunteers to reopen Agora" },
            { src: "agora-new-team.webp", alt: "The larger Agora team, around fifteen people, smiling together in front of a white magnolia tree", caption: "The team that took over when I moved to London" }
        ],
        stats: [ "community partnerships", "food policy advocacy", "knowledge and resource sharing" ],
    },
    design: {
        name: "Designer + Marketing",
        where: "Aahana's",
        link: { href: "https://aahanasnaturals.com/", text: "aahanasnaturals.com" },
        soul: "It started with offering to help on a slow day.",
        stats: ["Managing communications", "stocked across the USA", "designing multiple iterations"],
        // the packaging designs, newest first, shown as a slideshow at the bottom of the column
        photos: [
            { src: "aahanas-design3.webp", alt: "Four Aahana's Sprouted Power Bowls in the final design: teal cups with coloured lids, jungle illustrations and a photo of each bowl.", caption: "The final, cleaner design" },
            { src: "aahanas-design2.webp", alt: "Four Aahana's Lentil Bowls in a brighter design: dark patterned cups with large pink, blue, green and orange labels reading Lentil Bowl, and the protein amount on each.", caption: "Brighter, highlighting the lentils, for the American natural foods market" },
            { src: "aahanas-design1.webp", alt: "Four Aahana's rice and lentil bowls in the original packaging: dark patterned cups with bright pink, green, blue and orange labels.", caption: "The original design" }
        ]
    },
    educator: {
        name: "Educator",
        where: "Ages 5 to adult",
        soul: "Learning is a two way street.",
        stats: ["teaching since 16 years old", "supporting systems and teachers","educating for an evolving world"]
    },
    learner: {
        name: "Learner + Researcher",
        where: "UCL & UBC",
        soul: "UCL Institute of Education<br>UBC Resource Economics",
        // questions = grey text shown under the label boxes (<br> starts a new line)
        questions: "What does it mean to be Educated?<br>What does it mean to be Intelligent?<br>What is the role of institutions?<br>How do we approach solutions as systems?",
        stats: ["economy", "education", "technology"],
        // true = show "under construction" instead of this role's stories (they stay saved below).
        // Change to false to show them again.
        comingSoon: true
    },
    artist: {
        name: "Artist + Writer",
        where: "Dry pastel & ink pen",
        soul: "Made by hand, kept close.",
        // details = short points shown under the role, each a title (t) and text (d)
        details: [
            { t: "To observe the world around me", d: "From natural landscapes and the environment, to social systems and commentary." },
            { t: "As a form of communication and teaching", d: "I always have my journal and Pilot G2 pen, to map out and visualise systems with explanations." }
        ],
        // note = a short box shown instead of stories
        note: {
            title: "Kept offline, on purpose",
            text: "I've taken my art and writing down from the internet to protect it from scraping and misuse. My favorite mediums are dry pastel and pen."
        },
        // process = a spot for process shots and collages (never the finished pieces).
        // To add pictures, put them in images/work/ and list them, e.g.
        //   images: [{ src: "process1.webp", alt: "describe the picture" }]
        process: {
            title: "Process + collage",
            text: `I won't post finished pieces, but I'll share the process and collages here, protected with <a href="https://glaze.cs.uchicago.edu/" target="_blank" rel="noopener">Glaze</a>.`,
            images: [
                { src: "art-bc-forest.webp", alt: "Three dry pastel studies of BC forest and river, taped to a board beside sticks of pastel", caption: "" },
                { src: "art-pastel-hawaii.webp", alt: "Four dry pastel landscapes of Hawaiian coastline and sky, spread on a table with pastels and a cup of water", caption: "" },
                { src: "art-portfolio-pieces.webp", alt: "Portfolio pieces laid out on a studio table: sunsets, a lake, pink flowers and an autumn forest", caption: "" },
                { src: "art-draft-internals.webp", alt: "Pen drawing in a sketchbook of the stomach and intestines, in black lines over red hatching", caption: "" },
                { src: "art-draft-harm-reduction.webp", alt: "Rough pen sketch in a sketchbook of a man's face, a draft for a piece on harm reduction", caption: "" },
                { src: "art-pigment.webp", alt: "Hand-printed pigment banners hanging on a line in a studio workshop", caption: "" },
                { src: "art-rock-art.webp", alt: "Sand art on a beach: a flower made of pebbles and sticks, with lines drawn in the sand", caption: "" }
            ]
        }
    }
};

// a dashed "To write:" box for parts of a story that still need writing
const tbd = text => `<p class="tbd"><b>To write:</b> ${text}</p>`;

// a picture inside a story, with a caption under it
const pic = (src, alt, caption) =>
    `<figure class="story-pic"><img src="images/work/${src}" alt="${alt}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;

const STORIES = [
    {
        r: "educator", n: 1, when: "2018",
        t: "Finding my love for teaching",
        tease: "Tutoring maths and joining Best Buddies.",
        b: `<p>I tutored maths to younger students and joined Best Buddies, working with special abilities peers and building lasting friendships.</p><p>Doing this I first learned that I love learning, teaching, and working with students.</p>`
    },
    {
        r: "design", n: 4, when: "2022",
        t: "Started with a poster",
        tease: "The owner of the ice cream shop I worked at needed help with designing some posters.",
        b: `<p>The owner of the ice cream shop I worked at needed help with designing some posters. </p><p>It was a slow day, so I offered to help. The next week they came back and asked for help designing something else. I kept helping out with miscellaneous graphics, designs, and tasks, then I had a job.</p><p class="big">My first marketing and design job, for a company whose mission I actually believed in!</p>${pic("aahanas-design1.webp", "Four Aahana's rice and lentil bowls in the original packaging: dark patterned cups with bright pink, green, blue and orange labels.", "The original design.")}`
    },
    {
        r: "educator", n: 2, when: "2018-2024",
        t: "Teaching more formally",
        tease: "The youngest member at Lumos Debate, later featured in Forbes 30 Under 30 (2019).",
        b: `<p>At 16 I started as the youngest instructor, teaching research and writing skills, public speaking, PF debate, and Model UN to students aged 8 to 14 at a local summer camp.</p><p>Working at an up-and-coming afterschool enrichment program was not easy. New staff needed to be trained, resources needed to be designed, and curriculum needed to be developed.</p><p class="big">This is where I first gained experience working on a small team as the company began to grow.</p>`
    },
    {
        r: "educator", n: 3, when: "COVID, then Canada",
        t: "Keeping kids learning online",
        tease: "Creative lessons through lockdown, and teaching on remotely after moving.",
        b: `<p>When COVID hit, we had to get creative. I stayed working online, developing engaging activities and lessons to keep learning, socializing, and being a kid as normal as possible.</p><p>Moving to Canada did not stop me. I continued teaching remotely until everything went back in person, and even got to see some of my first students grow up.</p>`
    },
    {
        r: "design", n: 7, when: "2022 to 2025",
        t: "A team of two, across time zones",
        tease: "Growing sales from under $110K to $400K.",
        b: `<p>Connecting through calls across time zones, we made a small team. The two of us worked with other small businesses, customers, influencers, and retailers, doing whatever needed to get done to get the product placed.</p><p class="big">Sales grew from under US$110,000 (2022) to US$400,000 (2025).</p>${pic("aahanas-design2.webp", "Four Aahana's Lentil Bowls in the second design, with \"Lentil Bowl\" in large letters on each brightly coloured label.", "Brighter, highlighting the lentils, and targeted more towards the American natural foods market.")}`
    },
    {
        r: "educator", n: 10, when: "UBC, 2024",
        t: "Enjoying teaching in a more academic setting",
        tease: "Teaching assistant for project analysis and MEL report writing.",
        b: `<p>But I wanted to keep teaching. So I became a Teaching Assistant on development project analysis and Monitoring, Evaluation, and Learning (MEL) report writing at UBC.</p><p>Here I learned that I liked working with undergraduate students and in a more academic setting.</p>`
    },
    {
        r: "educator", n: 12, when: "Senior Educator, 2025",
        t: "The hardest classroom",
        tease: "20 kids, one educator, very little support.",
        b: `<p>Knowing that I loved teaching students aged 8 to adult, I wanted to try something new: Senior Educator at an educational camp, working with students aged 5 to 10.</p><p>That was HARRDDD. Kids are cute, but 20 kids with one educator, one support staff and very little support is quite difficult.</p><p>It did not matter how hard we worked. If the resources are not there, parents are not on the same page, and the curriculum does not fit the age group, it is very difficult to make actual learning happen.</p>`
    },
    {
        r: "learner", n: 13, when: "London",
        pivot: "If this is my experience, what is it like for full-time educators? I decided I wanted to support teachers on a systemic level.",
        t: "Learning how education systems work",
        tease: "UCL's Institute of Education, with peers from around the world.",
        b: `<p>To work on a systemic level, I needed to learn more about education systems and talk to real teachers.</p><p>That took me to University College London's Institute of Education. There, I worked with peers who had spent years in education around the world, while studying global education systems and higher education in formal settings.</p>`
    },
    {
        r: "educator", n: 14, when: "London, 2026",
        t: "Teaching differently",
        tease: "Learning with neurodivergent and students from margialised backgrouds who were told they wouldn't understand.",
        b: `<p>Simultaneously, I began work as an undergraduate economics tutor, working with diverse neurodivergent students on micro and macroeconomic foundations. Students who questioned everything and thought differently encouraged me to teach differently.</p><p>Seeing students who were told they "would not understand it" go beyond understanding to critiquing and excelling was one of the most gratifying experiences I've had as an educator.</p><p>I wondered if I would not have been the only female student of color in my economics courses if introductory teaching were more approachable and inclusive.</p>`
    },
    {
        r: "learner", n: 15, when: "UCL",
        t: "Seeing academia from the inside",
        tease: "Burnout on both sides of the lecture hall.",
        b: `<p>Though I learned a lot about economic theory, I also had qualms with the way modern academic thought is approached, especially in fast-paced courses. I longed for more collaborative discussion and criticality, but it seemed like no one had the capacity.</p><p>I talked to associate professors about the burnout they felt: adapting to new technology, competing for attention, managing larger classes with few teaching assistants, all while doing their own research and supervising students.</p><p class="big">Getting by is not how I believe innovative solutions form.</p>`
    },
    {
        r: "learner", n: 16, when: "research",
        t: "Following my own questions",
        tease: "What if my interests lie outside the existing data?",
        b: `<p>Even in my own research, I was advised to stick to established methods and choose achievable topics, which meant working within the confines of existing data and literature.</p><p class="big">But what if my interests lie elsewhere?</p>${tbd("what you researched instead, and what you found. Your home page mentions information that is missing or inconsistently reported. This is the place to tell that story.")}`
    },
    {
        r: "design", n: 17, when: "today",
        t: "Building the brand",
        tease: "Now stocked across the USA and in all New England Whole Foods.",
        b: `<p>I got the opportunity to collaborate on product development, design, brand narrative, design-kit assets, and the marketing approach.</p>${pic("aahanas-design3.webp", "Four Aahana's Sprouted Power Bowls in the final design: teal cups with coloured lids, jungle illustrations and a photo of each bowl.", "The final, cleaner design.")}<p class="big">A product now stocked across the USA, and in all New England Whole Foods!</p><p>I have since passed the torch to someone new, and you'll still find me helping out in the background or at events &lt;3</p><p><a href="https://www.instagram.com/aahanas_naturals/">@aahanas_naturals</a></p>`
    },
    // ---- Agora Cafe ----
    {
        r: "community", n: 5, when: "Sept 2022",
        pivot: "Food insecurity, Canada, and community.",
        t: "Community in food",
        tease: "Experiencing food insecurity myself, and starting to rescue food.",
        b: `<p>Moving to Canada was a big move, and I experienced food insecurity myself. That is what got me involved in food security, starting close to home by rescuing food from my own workplace.</p><p>It led me to Agora Cafe, a food security initiative, and to a community that gathers around food.</p>`
    },
    {
        r: "community", n: 6, when: "catering manager, Fall 2022",
        t: "Joining the team",
        tease: "Using catering as revenue to keep the cafe running.",
        b: `<p>Working with a graduate student, I started as Agora's catering manager, using catering as revenue to sustain daily operations.</p><p>From there I saw the issues that made daily operations stressful for volunteers and led to inefficiency. A community project only works if the people running it can keep going, so I began organizing daily operations better.</p>`
    },
    {
        r: "community", n: 8, when: "faculty transfer, 2023",
        t: "Committing to systems approaches",
        tease: "From business school to Land and Food Systems, and on to general manager.",
        b: `<p>The work changed what I wanted to study, and I transferred from business school to Land and Food Systems.</p><p>As general manager, I worked to create more organized systems and to engage volunteers, so that the community had a real stake in the cafe. The aim was community stakeholdership, financial responsibility, and systems that could sustain themselves.</p>`
    },
    {
        r: "community", n: 9, when: "2023",
        t: "Growing the project",
        tease: "Partnerships, food policy, impact, and more people engaged.",
        b: `<p>With steadier systems in place, we could look outward:</p><ul><li>building community partnerships</li><li>advocating for food policy</li><li>beginning impact analysis</li><li>growing engagement and service</li></ul>`
    },
    {
        r: "community", n: 11, when: "2024-2025",
        t: "Learning and sharing the process",
        tease: "A manual for others, and an international conference.",
        b: `<p>I wanted what we learned to be useful beyond our own cafe, so I began writing a manual to share with others, and presented our work at an international conference. My vision was for that learning to continue.</p><p>But this was interrupted by the opportunity to go to London to study. I rushed a last-minute graduation a year early, completing a directed studies and wrapping up my research.</p>`
    },
    {
        r: "community", n: 18, when: "now",
        t: "Returning to my roots",
        tease: "Staying connected from abroad, and seeing Agora as a model to share.",
        b: `<p>I continue to return and support Agora from abroad, staying connected and encouraging data collection for long-term research and advocacy.</p><p class="big">I always imagined Agora as more than one project, but a model that can be shared to tackle food security in different environments.</p>`
    }
];


// ---------- Rendering ----------

const roleKeys = Object.keys(ROLES);
let role = "all";       // "all" or a key of ROLES
let view = "chapters";  // "chapters" or "thread"

const chaptersEl = document.getElementById("chapters");
const threadEl = document.getElementById("thread");
const rolesEl = document.getElementById("roles");
const asEl = document.getElementById("as");
const chaptersBtn = document.getElementById("view-chapters");
const threadBtn = document.getElementById("view-thread");

// plain text (like the stat chips) is escaped so "<$110K" shows as written
const esc = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// each story appears in both views, so ids get a prefix to stay unique
function storyCard(story, prefix) {
    const id = `${prefix}-${story.n}`;
    return `
        <div class="card" data-r="${story.r}">
            <button type="button" aria-expanded="false" aria-controls="${id}">
                <span class="t">${story.t}<i aria-hidden="true">+</i></span>
                <span class="when">${story.when}</span>
                <span class="tease">${story.tease}</span>
            </button>
            <div class="body" id="${id}"><div>${story.b}</div></div>
        </div>`;
}

// a slideshow: one photo at a time, with arrows (set up by startCarousels below)
function carousel(photos, label) {
    return `
        <div class="carousel" role="region" aria-roledescription="slideshow" aria-label="${label}">
            <div class="track">
                ${photos.map((x, i) => `
                    <figure class="slide" aria-label="${i + 1} of ${photos.length}">
                        <img src="images/work/${x.src}" alt="${x.alt}" loading="lazy">
                        ${x.caption ? `<figcaption>${x.caption}</figcaption>` : ""}
                    </figure>`).join("")}
            </div>
            <div class="car-ctrl">
                <button type="button" class="prev" aria-label="Previous photo">&lsaquo;</button>
                <span class="count" aria-live="polite">1 / ${photos.length}</span>
                <button type="button" class="next" aria-label="Next photo">&rsaquo;</button>
            </div>
        </div>`;
}

// Chapters: one column per role
chaptersEl.innerHTML = roleKeys.map(key => {
    const r = ROLES[key];
    const stories = r.comingSoon
        ? `<div class="coming-soon"><p class="cs-title">Under construction</p><p>New things are coming soon.</p></div>`
        : r.note
        ? `<div class="note-box"><p class="nb-title">${r.note.title}</p><p>${r.note.text}</p></div>`
        : STORIES.filter(s => s.r === key).map(s => storyCard(s, "chap")).join("");
    return `
        <div class="col" data-r="${key}">
            <h3>${r.name}</h3>
            ${r.logo ? `<img class="logo" src="images/work/${r.logo.src}" alt="${r.logo.alt}">` : ""}
            <p class="where">${r.where}</p>
            ${r.link ? `<a class="role-link" href="${r.link.href}" target="_blank" rel="noopener">${r.link.text} &#8599;</a>` : ""}
            <p class="soul">${r.soul}</p>
            ${r.stats ? `<div class="stats">${r.stats.map(x => `<span class="stat">${esc(x)}</span>`).join("")}</div>` : ""}
            ${r.questions ? `<p class="soul questions">${r.questions}</p>` : ""}
            ${r.details ? `<dl class="details">${r.details.map(x => `<div><dt>${x.t}</dt><dd>${x.d}</dd></div>`).join("")}</dl>` : ""}
            ${stories}
            ${r.process ? `<div class="process">
                <p class="nb-title">${r.process.title}</p>
                <p>${r.process.text}</p>
                ${r.process.images.length
                    ? carousel(r.process.images, "Process and collage photos")
                    : `<p class="soon">Coming soon.</p>`}
            </div>` : ""}
            ${r.photos ? carousel(r.photos, `${r.where} photos`) : ""}
            ${r.picture ? pic(r.picture.src, r.picture.alt, r.picture.caption) : ""}
        </div>`;
}).join("");

// The thread: every story in time order, alternating sides
// true = show "in progress" instead of the timeline (the stories stay saved above).
// Change to false to bring the thread back.
const THREAD_IN_PROGRESS = true;

if (THREAD_IN_PROGRESS) {
    threadEl.classList.add("in-progress");
    threadEl.innerHTML = `<div class="coming-soon"><p class="cs-title">In progress</p><p>The thread is being rewoven. Check back soon.</p></div>`;
} else threadEl.innerHTML = STORIES
    .filter(s => !ROLES[s.r].comingSoon)     // roles under construction stay off the thread too
    .sort((a, b) => a.n - b.n)
    .map((s, i) => {
        const pivot = s.pivot ? `<p class="pivot">${s.pivot}</p>` : "";
        const side = i % 2 ? "right" : "left";
        return `${pivot}
            <div class="node ${side}" data-r="${s.r}">
                <span class="tag">${ROLES[s.r].name}</span>
                ${storyCard(s, "thread")}
            </div>`;
    }).join("");

// Role buttons
rolesEl.innerHTML = [["all", "all of it"], ...roleKeys.map(k => [k, ROLES[k].name.toLowerCase()])]
    .map(([key, label]) => `<button type="button" data-k="${key}" aria-pressed="${key === "all"}">${label}</button>`)
    .join("");

function render() {
    rolesEl.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === role));

    if (role === "all") {
        asEl.textContent = "a...";
    } else {
        const name = ROLES[role].name.toLowerCase();
        asEl.textContent = (/^[aeiou]/.test(name) ? "an " : "a ") + name;
    }

    // chapters: show only the chosen column, wider
    chaptersEl.classList.toggle("solo", role !== "all");
    chaptersEl.querySelectorAll(".col").forEach(c => c.classList.toggle("on", c.dataset.r === role));

    // thread: fade the other roles
    threadEl.querySelectorAll(".node").forEach(n => n.classList.toggle("dim", role !== "all" && n.dataset.r !== role));

    chaptersEl.hidden = view !== "chapters";
    threadEl.hidden = view !== "thread";
    chaptersBtn.setAttribute("aria-pressed", view === "chapters");
    threadBtn.setAttribute("aria-pressed", view === "thread");
}


// ---------- Interactions ----------

// open / close a story card
document.addEventListener("click", e => {
    const button = e.target.closest(".card > button");
    if (!button) return;
    const card = button.parentElement;
    const open = !card.hasAttribute("data-open");
    card.toggleAttribute("data-open", open);
    button.setAttribute("aria-expanded", open);
});

rolesEl.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (!button) return;
    role = button.dataset.k;
    render();
});

function setView(v) {
    view = v;
    try { localStorage.setItem("workView", view); } catch (err) { /* storage blocked: just don't remember */ }
    render();
}

chaptersBtn.addEventListener("click", () => setView("chapters"));
threadBtn.addEventListener("click", () => setView("thread"));

// remember the chosen view between visits
try {
    if (localStorage.getItem("workView") === "thread") view = "thread";
} catch (err) { /* ignore */ }

render();

// ---------- Slideshows ----------
// The photos sit in a row that scrolls sideways (so phones can swipe);
// the arrows and the timer just scroll it one photo at a time.
const ROTATE_EVERY = 5000;   // milliseconds between automatic turns
const stillMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".carousel").forEach(car => {
    const track = car.querySelector(".track");
    const count = car.querySelector(".count");
    const total = track.children.length;
    let paused = false;
    let at = 0;              // which photo is showing (0 = first)

    const show = i => { at = i; count.textContent = `${at + 1} / ${total}`; };
    const go = i => {
        show((i + total) % total);
        track.scrollTo({ left: at * track.clientWidth, behavior: stillMotion ? "auto" : "smooth" });
    };

    car.querySelector(".prev").addEventListener("click", () => go(at - 1));
    car.querySelector(".next").addEventListener("click", () => go(at + 1));

    // after a swipe, once the scrolling settles, note which photo it landed on
    let settle;
    track.addEventListener("scroll", () => {
        clearTimeout(settle);
        settle = setTimeout(() => show(Math.round(track.scrollLeft / track.clientWidth)), 150);
    });

    // pause while someone is looking at or using it
    car.addEventListener("mouseenter", () => paused = true);
    car.addEventListener("mouseleave", () => paused = false);
    car.addEventListener("focusin", () => paused = true);
    car.addEventListener("focusout", () => paused = false);
    track.addEventListener("touchstart", () => paused = true, { passive: true });

    if (!stillMotion && total > 1) {
        setInterval(() => {
            // only turn when it's visible on screen
            if (!paused && track.clientWidth && !document.hidden) go(at + 1);
        }, ROTATE_EVERY);
    }
});
