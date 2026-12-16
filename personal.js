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

// sticky notes on the cork board: [colour, text, tilt in degrees]
const NOTES = [
    ["#cdf1c3", "~Speak Mandarin!<br><br>~Practice French!", -3],
    ["#c3eaf1", "Encourage others to go bike packing?", 2],
    ["#f1e7c3", "Get a Job", -1],
    ["#ddc3f1", "Coding/ Building?", 3],
    ["#c3eaf1", "Support Local Businesses #SaveGreatDane", -2],
    ["#f1c3ee", "Art!<br><br>Animating!<br><br>Drawing!", 1]
];

// a dashed "To write:" box for parts that still need writing
const tbd = text => `<p class="tbd"><b>To write:</b> ${text}</p>`;

// plain text (album names) is escaped so "Silk & Soul" shows as written
const esc = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Pop-ups, keyed by name. title = heading, kicker = small line under it, body = HTML
const POPUPS = {
    music: {
        title: "On repeat",
        kicker: "Recently played, straight from my queue.",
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
        kicker: "Seat 9A, window, obviously.",
        body: () => `
            <div class="route">LDN<i aria-hidden="true"></i>YVR</div>
            <p>Home base is <b>Vancouver, Canada</b>. London is where I studied global education systems at UCL's Institute of Education.</p>
            ${tbd("the next place on the list.")}`
    },
    code: {
        title: "Coding / building?",
        kicker: "My laptop, and the stickers that tell you where I've been.",
        body: () => `
            <p>The newest thing on my to do list. This website is the first build.</p>
            <p>That <b>agora cafe</b> sticker is from <a href="work.html">Agora</a>, my community work, and the blue one says <b>Think Globally, Act Locally</b>.</p>
            ${tbd("the story behind the other stickers.")}`
    },
    read: {
        title: "Reading + writing",
        kicker: "In my free time.",
        body: () => tbd("what you're reading right now, and what you're writing.")
    },
    move: {
        title: "Yoga, running, and a good old backyard adventure!",
        kicker: "These shoes have done all three.",
        body: () => tbd("a favourite run, trail or backyard adventure.")
    },
    snack: {
        title: "Trail snacks",
        kicker: "Everything at the bottom of the bag.",
        body: () => tbd("your go-to snacks. The apple core can stay.")
    }
};

// Collage items, in the order they fly out of the bag.
//   picture = file name in images/personal/ (without .webp)
//   popup   = key in POPUPS (leave out for the star, which just spins)
//   label   = grey hover label
//   desktop = [x %, y %, width in vw, rotation in degrees]
//   phone   = [x %, y %, width in vw]   (under 700px wide)
const ITEMS = [
    { picture: "star",    label: "spin the star",                       desktop: [7, 11, 6, -6],     phone: [10, 5, 14] },
    { picture: "laptop",  popup: "code",   label: "laptop",             desktop: [22, 27, 24, -8],   phone: [32, 12, 54] },
    { picture: "airpods", popup: "music",  label: "music",              desktop: [49, 13, 10, 4],    phone: [78, 10, 24] },
    { picture: "cat",     popup: "cat",    label: "now spinning",       desktop: [66, 20, 9, 8],     phone: [80, 24, 24] },
    { picture: "choc2",   popup: "snack",  label: "snacks",             desktop: [91, 16, 7, -12],   phone: [88, 58, 14] },
    { picture: "bottle",  popup: "bike",   label: "bike packing",       desktop: [80, 45, 8.5, 14],  phone: [16, 33, 18] },
    { picture: "choc1",   popup: "snack",  label: "snacks",             desktop: [7, 44, 5, 10],     phone: [10, 52, 12] },
    { picture: "cloud",   popup: "todo",   label: "to do...",           desktop: [22, 53, 5, -4],    phone: [33, 62, 12] },
    { picture: "fish",    popup: "todo",   label: "to do...",           desktop: [14, 68, 11, -6],   phone: [20, 72, 28] },
    { picture: "choc3",   popup: "snack",  label: "snacks",             desktop: [31, 48, 5, 18],    phone: [48, 30, 11] },
    { picture: "ticket",  popup: "travel", label: "boarding pass",      desktop: [34, 76, 7.5, -66], phone: [82, 43, 15] },
    { picture: "choc4",   popup: "snack",  label: "snacks",             desktop: [64, 57, 3.5, 0],   phone: [60, 79, 8] },
    { picture: "book",    popup: "read",   label: "reading",            desktop: [69, 74, 11, 10],   phone: [78, 71, 27] },
    { picture: "apple",   popup: "snack",  label: "snacks",             desktop: [51, 86, 7.5, 12],  phone: [20, 90, 19] },
    { picture: "almond",  popup: "snack",  label: "snacks",             desktop: [59, 93, 2.6, 30],  phone: [44, 81, 7] },
    { picture: "almond",  popup: "snack",  label: "snacks",             desktop: [44, 90, 2.3, -40], phone: [51, 95, 6] },
    { picture: "shoes",   popup: "move",   label: "running shoes",      desktop: [86, 80, 16, -4],   phone: [66, 90, 42] }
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
    const popupAttrs = item.popup ? `data-popup="${item.popup}" aria-haspopup="dialog"` : "";
    return `
        <button type="button" class="item" ${popupAttrs} data-tag="${item.label}" aria-label="${item.label}" tabindex="-1"
            style="--i:${i}; --x:${x}; --y:${y}; --w:${w}; --r:${r}; --mx:${mx}; --my:${my}; --mw:${mw}">
            <img src="${IMG}${item.picture}.webp" alt="" draggable="false">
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
    items.forEach(item => item.tabIndex = open ? 0 : -1);   // hidden items stay out of the tab order
    if (!open) closePop();
}

bag.addEventListener("click", () => setOpen(!isOpen));


// ---------- Pop-ups ----------

function openPop(item) {
    const card = POPUPS[item.dataset.popup];
    lastItem = item;
    popContent.innerHTML = `<h2 id="pop-title">${card.title}</h2><p class="k">${card.kicker}</p>${card.body()}`;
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
    if (lastItem && isOpen) lastItem.focus({ preventScroll: true });
}

function spinStar(item) {
    item.classList.remove("spin");
    void item.offsetWidth;          // restart the animation
    item.classList.add("spin");
}

function activate(item) {
    if (item.dataset.popup) openPop(item);
    else spinStar(item);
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
