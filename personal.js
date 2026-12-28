// ---------- Content ----------
// To add something to the backpack: add its picture to images/personal/,
// add one object to ITEMS, and (if it opens a pop-up) one entry to POPUPS.

const IMG = "images/personal/";

// albums for the "On repeat" shelf; covers are al0.jpg, al1.jpg ... in this order
const ALBUMS = [
    ["Premiers émois", "Vendredi sur Mer"],
    ["Serfs Up!", "Fat White Family"],
    ["Play: The Complete Recordings", "Moby"],
    ["Virgin", "Lorde"],
    ["This Is Happening", "LCD Soundsystem"],
    ["Make Room Come Change", "Liam Berg"],
    ["Music, Fashion, Film", "Charli xcx"],
    ["Quebec", "Ween"],
    ["50 ballerinas", "jigitz"],
    ["Ugh", "Ebi Soda"],
    ["This Empty Northern Hemisphere", "Gregory Alan Isakov"],
    ["#1", "Pharaoh Overlord"],
    ["open this wall", "berlioz"],
    ["The Rabbit That Hunts Tigers", "Yin Yin"],
    ["Mint", "Orions Belte"],
    ["Come Away With Me", "Norah Jones"],
    ["Silk & Soul", "Nina Simone"],
    ["Messy", "Olivia Dean"],
    ["Mystère", "La Femme"],
    ["Actual Life 3", "Fred again.."],
    ["Luar", "Gilberto Gil"],
    ["Nuova Napoli", "Nu Genea"],
    ["songs", "Adrianne Lenker"]
];

// books I've read, in the order I added them: [title, my rating out of 5]
const BOOKS = [
    ["All the Way to The River", 5],
    ["Mother Mary Comes to me", 4],
    ["Handmaids Tale", 4],
    ["The Reader", 5],
    ["Lolita", 4],
    ["Decolonial Economics", 5],
    ["The Fall of the Ivory Tower", 5],
    ["We will not be Saved/ We are Jaguars", 5],
    ["October Man", 4],
    ["All There is to Know About Love", 3],
    ["Small Bodies Of Water", 4],
    ["Girls Play Dead", 5],
    ["Chess", 4],
    ["True Grit", 5],
    ["I am Malala", 3],
    ["Strangers", 4],
    ["It Starts with Anger", 3],
    ["Beyond Belief", 4],
    ["The Fox Hunt", 2],
    ["Just Kids", 4],
    ["Watching the Door", 4],
    ["The Stories of Eva Luna", 3.5],
    ["In the House of the Interpreter", 4],
    ["Somebody I Used to Know", 5],
    ["Piero", 3.5],
    ["They Called us Exceptional", 4],
    ["Decolonial Economics", 4],
    ["The Return", 3.5],
    ["Memoirs of a Geisha", 5],
    ["Dorian Gray", 3.5],
    ["Private revolutions", 5],
    ["Three Cups of Tea", 3],
    ["Stones to Schools", 3],
    ["Braiding Sweet Grass", 5],
    ["Everything I Know About Love", 4],
    ["I'm Glad my Mom Died", 4.5],
    ["Crying in H-Mart", 5],
    ["House of Sticks", 4.5],
    ["Mango House", 3],
    ["Fahrenheit 451", 4],
    ["1984", 4.5],
    ["Siddhartha", 4],
    ["Into the Wild", 4],
    ["The hate you Give", 4],
    ["The Glass Castle", 4.5],
    ["The Bell Jar", 5],
    ["Belonging", 3],
    ["Love Does", 3],
    ["Farmer and the Obstetrician", 4],
    ["First they killed my Father", 5],
    ["Wild ginger", 4],
    ["The boy in the Striped Pyjamas", 3],
    ["House of the Spirits", 4],
    ["Pride and Prejudice", 3],
    ["Great Expectations", 3],
    ["Cold Mountain", 3],
    ["The Things they Carried", 4],
    ["The Joy Luck Club", 3],
    ["The Woman Warrior", 3.5],
    ["Good man of nanking", 4],
    ["A village with my Name", 4.5],
    ["Girls in Pieces", 4.5],
    ["Girl, Interrupted", 4.5],
    ["Lord of the Flies", 3],
    ["Gone Girl", 4],
    ["The Giver", 3],
    ["To Kill a Mockingbird", 3.5],
    ["The Great Gatsby", 3.5],
    ["Animal Farm", 4],
    ["I know why the Caged Birds sing", 4],
    ["Night", 3],
    ["Educated", 4],
    ["Becoming Michelle Obama", 4]
];

// sticky notes on the cork board: [colour, text, tilt in degrees]
const NOTES = [
    ["#cdf1c3", "~Speak Mandarin!<br><br>~Practice French!", -3],
    ["#c3eaf1", "Encourage others to go bike packing?", 2],
    ["#f1e7c3", "Get a Job", -1],
    ["#ddc3f1", "Coding/ Building?", 3],
    ["#c3eaf1", "Support Local Businesses #SaveGreatDane Change.org/ savegreatdane", -2],
    ["#f1c3ee", "Art!<br><br>Animating!<br><br>Drawing!", 1]
];

// a dashed "To write:" box for parts that still need writing
const tbd = text => `<p class="tbd"><b>To write:</b> ${text}</p>`;

// plain text (album names) is escaped so "Silk & Soul" shows as written
const esc = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Pop-ups, keyed by name. title = heading, kicker = small line under it, body = HTML
// Substacks: shown as pages torn out of the notebook (in the notebook pop-up).
// Fill in each one: name, a short line about it, and its web address.
const SUBSTACKS = [
    { name: "The Education Economy", about: "Just some commentary on education :)", url: "https://substack.com/@educationeconomy" }
];

// the torn-page Substack links (used in the notebook and the laptop pop-ups)
const substackPages = (heading = "A few pages make it out of the notebook&hellip;") => `
    <p class="torn-head">${heading}</p>
    <div class="torn">
        ${SUBSTACKS.map((sub, i) => `
            <a class="page" style="--tilt:${i % 2 ? 1.5 : -1.5}deg" ${sub.url ? `href="${sub.url}" target="_blank" rel="noopener"` : ""}>
                <b>${esc(sub.name)}</b>
                <span>${esc(sub.about)}</span>
                <small>${sub.url ? "read on Substack &rarr;" : "link coming soon"}</small>
            </a>`).join("")}
    </div>`;

const POPUPS = {
    notebook: {
        title: "Little black notebooks",
        kicker: "I do all of my notes, writing, drafting and drawing in hundreds of these little black notebooks that I bring with me everywhere.",
        body: () => substackPages()
    },
    pen: {
        title: "Pilot G2",
        kicker: "The only pen I will use."
    },
    hat: {
        title: "My red hat",
        kicker: "You will always find me in my red hat, which I crocheted. It's based on the traditional Norwegian protest hat."
    },
    music: {
        title: "Albums I Love",
        kicker: "Currently loving UK Post-Punk, French Pop, Jazz, and New Wave.",
        body: () => `
            <div class="shelf" id="shelf" tabindex="0" aria-label="Albums">
                ${ALBUMS.map(([album, artist], i) => `
                    <figure>
                        <img src="${IMG}al${i}.jpg" alt="" loading="lazy">
                        <figcaption>${esc(album)}<span>${esc(artist)}</span></figcaption>
                    </figure>`).join("")}
            </div>
            <div class="arrows">
                <button type="button" data-scroll="-1" aria-label="Previous albums">←</button>
                <button type="button" data-scroll="1" aria-label="Next albums">→</button>
                <small>${ALBUMS.length} albums</small>
            </div>`
    },
    cat: {
        title: "Now spinning",
        kicker: "The last thing in my headphones.",
        body: () => `
            <div class="vinyl">
                <div class="record"><img src="${IMG}al0.jpg" alt=""></div>
                <p><b>${esc(ALBUMS[0][0])}</b><br>${esc(ALBUMS[0][1])}</p>
            </div>
            ${tbd("who this cat is, and why they get to wear the headphones.")}`
    },
    todo: {
        title: "Things on my mind",
        kicker: "My to do list, pinned to the cork board.",
        body: () => `
            <div class="board">
                ${NOTES.map(([colour, text, tilt]) => `<div class="note" style="background:${colour}; --tilt:${tilt}deg">${text}</div>`).join("")}
            </div>`
    },
    bike: {
        title: "Biking across Europe!",
        kicker: "At the moment, this bottle is strapped to my bike.",
        body: () => `
            <img class="photo" src="images/BikeBoatSasha.png" alt="Me with my bike on the ferry">
            <p>Also on my to do list: <b>encourage others to go bike packing?</b></p>
            ${tbd("the route so far, a favourite stop, and what you never pack without.")}`
    },
    travel: {
        title: "London to Vancouver",
        kicker: "Home base is Vancouver, Canada.",
        body: () => `
            <div class="route">LDN<i aria-hidden="true"></i>YVR</div>
            <p>I like to work everywhere, and I am lucky to have lived and travelled in so many different places. But I am also excited to be moving back to North America and getting settled on a project I care about!</p>`
    },
    code: {
        title: "I love my computer!",
        kicker: "Honestly I love doing computer time, learning new things, and .",
        body: () => `
            <p>The newest thing on my to do list. This is where I spend a lot of my time, and I am always learning new things.</p>
            ${substackPages("Some of what I write on here&hellip;")}`
    },
    read: {
        title: "Some Books I've Enjoyed",
        kicker: "I am a lover of memoirs, history, and trying to read more novels.",
        body: () => `
            <p class="list-head"><b>Books I've read</b><small>${BOOKS.length} books</small></p>
            <ol class="books" tabindex="0" aria-label="Books I've read, with my ratings">
                ${BOOKS.map(([title, rating]) => `
                    <li>
                        <span class="book-title">${esc(title)}</span>
                        <span class="rating" aria-label="${rating} out of 5">${rating}/5</span>
                    </li>`).join("")}
            </ol>`
    }
};

// Collage items, in the order they fly out of the bag.
//   picture = file name in images/personal/ (without .webp)
//   popup   = key in POPUPS (optional: leave out for no pop-up)
//   label   = grey hover label (optional: leave out for no label)
//   spin    = true to spin when clicked (the star)
//   desktop = [x %, y %, width in vw, rotation in degrees]
//   phone   = [x %, y %, width in vw]   (under 700px wide)
const ITEMS = [
    { picture: "star",    spin: true, label: "spin the star",                       desktop: [7, 11, 6, -6],     phone: [10, 5, 14] },
    { picture: "laptop",  popup: "code",   label: "laptop",             desktop: [22, 27, 24, -8],   phone: [32, 12, 54] },
    { picture: "airpods", popup: "music",  label: "music",              desktop: [49, 13, 10, 4],    phone: [78, 10, 24] },
    { picture: "cat",     popup: "cat",    label: "now spinning",       desktop: [66, 20, 9, 8],     phone: [80, 24, 24] },
    { picture: "choc2",   popup: "snack",  label: "...i love chocolate...",             desktop: [96, 10, 4.5, -12],  phone: [93, 56, 10] },
    { picture: "bottle",  popup: "bike",   label: "bike packing",       desktop: [80, 45, 8.5, 14],  phone: [16, 33, 18] },
    { picture: "choc1",   popup: "snack",  label: "mandatory chocolate",             desktop: [3.5, 40, 3.5, 10],  phone: [7, 50, 9] },
    { picture: "cloud",   popup: "todo",   label: "to do...",           desktop: [22, 53, 5, -4],    phone: [33, 62, 12] },
    { picture: "fish",    popup: "todo",   label: "recently I have loved driving fish",           desktop: [14, 68, 11, -6],   phone: [20, 72, 28] },
    { picture: "choc3",   popup: "snack",  label: "chocolate always",             desktop: [3.5, 60, 3.5, 18],  phone: [6, 62, 8] },
    { picture: "ticket",  popup: "travel", label: "boarding pass",      desktop: [34, 76, 7.5, -66], phone: [82, 43, 15] },
    { picture: "choc4",   popup: "snack",  label: "...chocolate",             desktop: [96.5, 72, 2.5, 0],  phone: [94, 74, 6] },
    { picture: "book",    popup: "read",   label: "reading",            desktop: [69, 74, 11, 10],   phone: [78, 71, 27] },
    { picture: "apple",   popup: "snack",  label: "Apples are the most tactical fruit",             desktop: [51, 86, 7.5, 12],  phone: [20, 90, 19] },
    { picture: "almond",  popup: "snack",  label: "snacks",             desktop: [97, 93, 1.9, 30],   phone: [95, 86, 5] },
    { picture: "almond",  popup: "snack",  label: "snacks",             desktop: [91, 96, 1.7, -40],  phone: [89, 96, 4.5] },
    { picture: "shoes",   popup: "move",   label: "running shoes",      desktop: [86, 80, 16, -4],   phone: [66, 90, 42] },
    { picture: "climbingshoes",                                          desktop: [35, 10, 11, 6],    phone: [62, 34, 20] },
    { picture: "wheel",   label: "ive had too many bikes stolen",         desktop: [8, 87, 10, 0],     phone: [48, 70, 22] },
    { picture: "bikelights", label: "safety first",                      desktop: [93, 59, 7, -8],    phone: [73, 60, 13] },
    // openPicture = a second picture it swaps to while its pop-up is open
    { picture: "notebook", openPicture: "notebook-open", popup: "notebook", label: "my notebook", desktop: [37, 40, 11, -4], phone: [30, 43, 22] },
    { picture: "pen",     popup: "pen",    label: "the only pen",       desktop: [55, 25, 5, 25],    phone: [92, 34, 9] },
    { picture: "redhat",  popup: "hat",    label: "my red hat",         desktop: [77, 20, 9, -8],    phone: [62, 28, 14] }
];


// ---------- Rendering ----------

const stage = document.getElementById("stage");
const itemsEl = document.getElementById("items");
const bag = document.getElementById("bag");
const pop = document.getElementById("pop");
const popContent = document.getElementById("pop-content");
const popClose = document.getElementById("pop-close");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(max-width: 700px)");

itemsEl.innerHTML = ITEMS.map((item, i) => {
    const [x, y, w, r] = item.desktop;
    const [mx, my, mw] = item.phone;
    // only items whose pop-up exists in POPUPS open one; the others just show their label
    const hasPopup = item.popup && POPUPS[item.popup];
    const popupAttrs = hasPopup ? `data-popup="${item.popup}" aria-haspopup="dialog"` : "";
    // three kinds of item: "spinner" (spin: true) spins when clicked,
    // "labelled" (has a label) shows it on hover, "decor" (no label) is just a picture to drag around
    const kind = item.spin ? "spinner" : item.label ? "labelled" : "decor";
    const labelAttrs = item.label ? `data-tag="${item.label}" aria-label="${item.label}"` : `aria-hidden="true"`;
    return `
        <button type="button" class="item ${kind}" ${popupAttrs} ${labelAttrs} tabindex="-1"
            style="--i:${i}; --x:${x}; --y:${y}; --w:${w}; --r:${r}; --mx:${mx}; --my:${my}; --mw:${mw}">
            <img src="${IMG}${item.picture}.webp" alt="" draggable="false"
                ${item.openPicture ? `data-closed="${IMG}${item.picture}.webp" data-opened="${IMG}${item.openPicture}.webp"` : ""}>
        </button>`;
}).join("");

const items = [...itemsEl.children];
let isOpen = false;
let lastItem = null;    // item whose pop-up is open, to return focus to


// ---------- Open / pack the backpack ----------

function setOpen(open) {
    isOpen = open;
    document.body.classList.toggle("open", open);
    bag.setAttribute("aria-expanded", open);
    bag.setAttribute("aria-label", open ? "Pack my backpack back up" : "Open my backpack");
    // hidden items, and decor that does nothing when clicked, stay out of the tab order
    items.forEach(item => item.tabIndex = open && !item.classList.contains("decor") ? 0 : -1);
    if (!open) closePop();
}

bag.addEventListener("click", () => setOpen(!isOpen));


// ---------- Pop-ups ----------

// items with an openPicture (the notebook) swap to it while their pop-up is open
function showOpened(item, opened) {
    const img = item && item.querySelector("img[data-opened]");
    if (!img) return;
    img.src = opened ? img.dataset.opened : img.dataset.closed;
    img.classList.toggle("is-open", opened);      // the open notebook is wider, so CSS stretches it
}

function openPop(item) {
    const card = POPUPS[item.dataset.popup];
    if (lastItem !== item) showOpened(lastItem, false);
    lastItem = item;
    showOpened(item, true);
    // body is optional: a pop-up can be just a title and kicker
    popContent.innerHTML = `<h2 id="pop-title">${card.title}</h2><p class="k">${card.kicker}</p>${card.body ? card.body() : ""}`;
    pop.hidden = false;

    // place it beside the item, kept inside the window (on phones CSS turns it into a bottom sheet)
    const r = item.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight;
    let x = r.right + 16;
    if (x + w > innerWidth - 12) x = r.left - w - 16;
    if (x < 12) x = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2));
    const y = Math.max(12, Math.min(innerHeight - h - 12, r.top + r.height / 2 - h / 2));
    pop.style.left = x + "px";
    pop.style.top = y + "px";
    pop.style.setProperty("--ox", (r.left + r.width / 2 - x) + "px");   // grow out of the item
    pop.style.setProperty("--oy", (r.top + r.height / 2 - y) + "px");

    // restart the pop-in animation
    pop.style.animation = "none";
    void pop.offsetWidth;
    pop.style.animation = "";

    popClose.focus({ preventScroll: true });
}

function closePop() {
    if (pop.hidden) return;
    pop.hidden = true;
    showOpened(lastItem, false);
    if (lastItem && isOpen) lastItem.focus({ preventScroll: true });
}

function spinStar(item) {
    item.classList.remove("spin");
    void item.offsetWidth;          // restart the animation
    item.classList.add("spin");
}

function activate(item) {
    if (item.dataset.popup) openPop(item);
    else if (item.classList.contains("spinner")) spinStar(item);
}

popClose.addEventListener("click", closePop);

document.addEventListener("keydown", e => {
    if (e.key === "Escape") closePop();
});

// a click outside the card (and not on another item) closes it
document.addEventListener("pointerdown", e => {
    if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".item")) closePop();
});

// album shelf: ← → buttons and arrow keys
const scrollShelf = amount => {
    const shelf = document.getElementById("shelf");
    if (shelf) shelf.scrollBy({ left: amount, behavior: reduceMotion.matches ? "auto" : "smooth" });
};

pop.addEventListener("click", e => {
    const button = e.target.closest("[data-scroll]");
    const shelf = document.getElementById("shelf");
    if (button && shelf) scrollShelf(button.dataset.scroll * shelf.clientWidth * 0.8);
});

pop.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") scrollShelf(124);
    if (e.key === "ArrowLeft") scrollShelf(-124);
});


// ---------- Click opens, drag rearranges ----------

let drag = null;

itemsEl.addEventListener("pointerdown", e => {
    const item = e.target.closest(".item");
    if (!item || !isOpen || e.button !== 0) return;
    drag = { item, x0: e.clientX, y0: e.clientY, moved: false };
    item.setPointerCapture(e.pointerId);
});

itemsEl.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;     // 6px threshold, so a click isn't a drag
    if (!drag.moved) {
        drag.moved = true;
        drag.item.classList.add("drag");
        closePop();
    }
    const r = stage.getBoundingClientRect();
    const px = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
    const py = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
    drag.item.style.setProperty(phone.matches ? "--mx" : "--x", px);
    drag.item.style.setProperty(phone.matches ? "--my" : "--y", py);
});

function endDrag(e) {
    if (!drag) return;
    const { item, moved } = drag;
    drag = null;
    item.classList.remove("drag");
    if (!moved && e.type === "pointerup") activate(item);
}

itemsEl.addEventListener("pointerup", endDrag);
itemsEl.addEventListener("pointercancel", endDrag);

// keyboard: Enter or Space opens / spins
itemsEl.addEventListener("keydown", e => {
    const item = e.target.closest(".item");
    if (item && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        activate(item);
    }
});
