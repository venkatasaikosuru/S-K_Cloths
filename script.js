// ============ 1. ALL EDITABLE CONTENT (brand, products, categories, slides) ============
const BRAND = { name: "S&K Clothing", tagline: "Style · Fashion · Elegance", slogan: "Shop More, Save More.", phone: "+917013976250", whatsapp: "917013976250" };

// Products. Prices are PLACEHOLDERS: replace with your real prices.
// cat must be one of your 6 clothing types (see CATS below)
//{ id: 4, name: "Marigold Heritage Print Suit", cat: "Ethnic Suit", img: "images/p4.jpg", price: 2999, mrp: 4299, tag: "New", fabric: "Digital-print lawn with a paisley border dupatta" },
const PRODUCTS = [
  { id: 1, name: "Plum Zardosi Anarkali", cat: "Ethnic Suit", img: "images/p1.jpg",tag: "Bestseller", fabric: "Silk-blend kurta with zardosi yoke and floral organza dupatta" },
  { id: 2, name: "Rosewood Floral Anarkali Set", cat: "Ethnic Gown", img: "images/p2.jpg",  tag: "New", fabric: "Soft mul cotton with pintucks, tiny floral motifs and a tasselled dupatta" },
  { id: 3, name: "Olive Rose Embroidered Kurta Set", cat: "Designer Kurta Set", img: "images/p3.jpg",  tag: "", fabric: "Cotton blend with lace neckline and thread-work roses" },
  { id: 4, name: "Marigold Heritage Print Suit", cat: "Ethnic Suit", img: "images/p4.jpg", tag: "New", fabric: "Digital-print lawn with a paisley border dupatta" },
  { id: 5, name: "Sage Chikankari Suit with Net Dupatta", cat: "Ethnic Suit", img: "images/p5.jpg", tag: "", fabric: "Linen-feel kurta with white thread yoke and embroidered net dupatta" },
  { id: 6, name: "Wine and Cocoa Pleated Anarkali", cat: "Ethnic Gown", img: "images/p6.jpg",  tag: "", fabric: "Flowing rayon pleats with a mirror-work gold yoke" },
  { id: 7, name: "Mint Elephant Print Suit", cat: "Designer Kurta Set", img: "images/p7.jpg", tag: "Bestseller", fabric: "Cotton slub with elephant and palm motifs and a printed dupatta" },
  { id: 8, name: "Violet Block Print Cotton Set", cat: "Designer Kurta Set", img: "images/p8.jpg", tag: "", fabric: "Breathable hand-block style cotton, ideal for everyday wear" },
  { id: 9, name: "Teal Hand-Work Anarkali", cat: "Ethnic Gown", img: "images/p9.jpg",tag: "New", fabric: "Georgette-feel flare with embroidered yoke and scalloped dupatta" },
  { id: 10, name: "Magenta and Cocoa Anarkali Set", cat: "Ethnic Gown", img: "images/p10.jpg", tag: "", fabric: "Colour-block cotton silk with gota lace border dupatta" },
  { id: 11, name: "Crisp White Shirt and Navy Trousers", cat: "Office Wear", img: "images/p11.jpg",  tag: "", fabric: "Wrinkle-resistant cotton blend for a sharp, comfortable workday" },
  { id: 12, name: "Cream Linen Kurta", cat: "Linen Kurta", img: "images/p12.jpg",  tag: "", fabric: "Breathable linen in a soft cream tone for daily wear" },
  { id: 13, name: "Navy Office Dress", cat: "Office Dress", img: "images/p13.jpg",  tag: "", fabric: "Structured stretch fabric that moves easily through long days" },
  { id: 14, name: "Olive Floral Embroidered Kurta Set", cat: "Designer Kurta Set", img: "images/p14.jpg", tag: "New", fabric: "Soft cotton blend with hand-embroidered floral motifs and matching trousers" },
  { id: 15, name: "Emerald and Royal Blue Anarkali", cat: "Ethnic Gown", img: "images/p15.jpg", tag: "", fabric: "Two-tone flared anarkali with a gold-trim yoke and plain dupatta" },
  { id: 16, name: "Chocolate Scalloped Neck Kurta", cat: "Office Wear", img: "images/p16.jpg", tag: "", fabric: "Textured fabric with gold buti motifs and a scalloped neckline" },
  { id: 17, name: "Scarlet Buti Straight Kurta", cat: "Office Wear", img: "images/p17.jpg", tag: "", fabric: "Woven cotton with fine stripes, buti motifs and a notched neckline" },
  { id: 18, name: "Navy Gold Buti Kurta", cat: "Office Wear", img: "images/p18.jpg", tag: "", fabric: "Navy cotton with golden buti prints, easy for daily office wear" },
  { id: 19, name: "Steel Blue Scalloped Kurta", cat: "Office Wear", img: "images/p19.jpg", tag: "", fabric: "Silk-feel fabric with gold motifs and a scalloped neckline" },
  { id: 20, name: "Magenta Floral Anarkali Suit", cat: "Ethnic Suit", img: "images/p20.jpg", tag: "New", fabric: "Soft cotton silk kurta with floral threadwork and a net dupatta" },
  { id: 21, name: "Red Bandhani Print Suit", cat: "Ethnic Suit", img: "images/p21.jpg", tag: "", fabric: "Printed cotton kurta set with a contrast bandhani dupatta" },
  { id: 22, name: "Blush Embroidered Yoke Suit", cat: "Ethnic Suit", img: "images/p22.jpg", tag: "New", fabric: "Light fabric with embroidered yoke, lace border and floral dupatta" },
  { id: 23, name: "Ivory Floral Kurta Set with Dupatta", cat: "Designer Kurta Set", img: "images/p23.jpg", tag: "", fabric: "Cream cotton with floral print and a gold-border dupatta" },
  { id: 24, name: "Teal Floral Block Suit", cat: "Ethnic Suit", img: "images/p24.jpg", tag: "New", fabric: "Teal cotton with bold floral motifs, trousers and dupatta" },
  { id: 25, name: "Rust Mirror-Work Suit Fabric Set", cat: "Ethnic Suit", img: "images/p25.jpg", tag: "", fabric: "Embroidered yoke kurta with mirror work, bottom and printed dupatta" },
  { id: 26, name: "Mustard Floral Banarasi Suit", cat: "Ethnic Suit", img: "images/p26.jpg", tag: "Bestseller", fabric: "Mustard kurta with large floral motifs and a Banarasi-style dupatta" },
  { id: 27, name: "Aubergine Embroidered Suit", cat: "Ethnic Suit", img: "images/p27.jpg", tag: "", fabric: "Deep plum kurta with embroidered hem and a sequin-dotted dupatta" },
  { id: 28, name: "Coffee Brown Embroidered Suit", cat: "Ethnic Suit", img: "images/p28.jpg", tag: "", fabric: "Brown kurta with pink thread embroidery and a matching dupatta" },
  { id: 29, name: "Ivory Chikan Set with Grey Dupatta", cat: "Designer Kurta Set", img: "images/p29.jpg", tag: "", fabric: "Cream embroidered kurta set with woven grey dupatta" },
  { id: 30, name: "Navy Hem-Embroidered Suit", cat: "Ethnic Suit", img: "images/p30.jpg", tag: "", fabric: "Navy kurta with embroidered border and a coordinated dupatta" },
  { id: 31, name: "Maroon Border-Embroidered Suit", cat: "Ethnic Suit", img: "images/p31.jpg", tag: "", fabric: "Flared kurta with white embroidered border and dupatta" },
  { id: 32, name: "Wine and Navy Pleated Gown", cat: "Ethnic Gown", img: "images/p32.jpg", tag: "Bestseller", fabric: "Sleeveless pleated anarkali with a zari-border hem and navy dupatta" },
  { id: 33, name: "Rust and Purple Pleated Anarkali", cat: "Ethnic Gown", img: "images/p33.jpg", tag: "", fabric: "Full-flare pleated gown with a woven border and contrast yoke" },
  { id: 34, name: "Dusty Blue Embroidered Anarkali", cat: "Ethnic Gown", img: "images/p34.jpg", tag: "", fabric: "Soft flared anarkali with scattered embroidery and sheer dupatta" },
  { id: 35, name: "Powder Blue Deer Motif Anarkali", cat: "Ethnic Gown", img: "images/p35.jpg", tag: "New", fabric: "Light cotton with embroidered yoke and a scalloped dupatta" },
  { id: 36, name: "Magenta Jamdani Suit", cat: "Ethnic Suit", img: "images/p36.jpg", tag: "", fabric: "Magenta kurta with jamdani-style motifs and a woven dupatta" },
  { id: 37, name: "Rose Pink Printed Dupatta Suit", cat: "Ethnic Suit", img: "images/p37.jpg", tag: "", fabric: "Pale pink kurta set with a bird and floral printed dupatta" },
  { id: 38, name: "Peach Pintuck Anarkali", cat: "Ethnic Gown", img: "images/p38.jpg", tag: "", fabric: "Peach cotton with pintucks, light embroidery and matching dupatta" },
  { id: 39, name: "Sky Blue Embroidered Anarkali", cat: "Ethnic Gown", img: "images/p39.jpg", tag: "", fabric: "Soft flowing anarkali with embroidered yoke and sleeves" },
  { id: 40, name: "Caramel Buti Kurta with White Dupatta", cat: "Designer Kurta Set", img: "images/p40.jpg", tag: "", fabric: "Brown kurta with white buti panels and a lace-edge dupatta" },
  { id: 41, name: "Pistachio Lace Kurta Set", cat: "Designer Kurta Set", img: "images/p41.jpg", tag: "", fabric: "Soft green cotton with thread embroidery and scalloped lace" },
  { id: 42, name: "Plum Yoke Embroidered Anarkali", cat: "Ethnic Gown", img: "images/p42.jpg", tag: "Bestseller", fabric: "Plum anarkali with a richly embroidered yoke and border dupatta" },
  { id: 43, name: "Lime Green Flared Anarkali", cat: "Ethnic Gown", img: "images/p43.jpg", tag: "New", fabric: "Flowing lime anarkali with embroidered yoke and dupatta" },
  { id: 44, name: "Honey Gold Floral Anarkali", cat: "Ethnic Gown", img: "images/p44.jpg", tag: "", fabric: "Golden tissue-feel anarkali with floral motifs and a contrast dupatta" },
  { id: 45, name: "Olive Thread-Work Kurta Set", cat: "Designer Kurta Set", img: "images/p45.jpg", tag: "", fabric: "Olive cotton with embroidered yoke and floral thread-work" },
  { id: 46, name: "Lemon Yellow Embroidered Kurta Set", cat: "Designer Kurta Set", img: "images/p46.jpg", tag: "New", fabric: "Bright cotton with floral embroidery and a matching dupatta" },
  { id: 47, name: "Yellow Lotus Print Suit", cat: "Ethnic Suit", img: "images/p47.jpg", tag: "", fabric: "Yellow sleeveless kurta with lotus prints and a net dupatta" },
  { id: 48, name: "Rose Pink Embroidered Anarkali", cat: "Ethnic Gown", img: "images/p48.jpg", tag: "", fabric: "Pink anarkali with embroidered yoke, pintucks and dupatta" },
  { id: 49, name: "Grey Ikat Print Kurta", cat: "Office Wear", img: "images/p49.jpg", tag: "", fabric: "Cotton kurta with ikat motifs and an embroidered V-neck" },
  { id: 50, name: "Plum Geometric Print Kurta", cat: "Office Wear", img: "images/p50.jpg", tag: "", fabric: "Comfortable cotton with a bold white geometric print" },
  { id: 51, name: "Purple Star Motif Kurta", cat: "Office Wear", img: "images/p51.jpg", tag: "", fabric: "Plain-weave cotton with subtle star embroidery" },
  

  
];
// Your 6 clothing types for the carousel, menu and filters (name, photo)
const CATS = [["Ethnic Suit", "images/p5.jpg", "suit"], ["Designer Kurta Set", "images/p3.jpg", "lotus"], ["Office Wear", "images/p11.jpg", "office"], ["Linen Kurta", "images/p12.jpg", "cotton"], ["Office Dress", "images/p13.jpg", "dress"], ["Ethnic Gown", "images/p9.jpg", "gown"]];
// Hero slides (<em> makes the gold italic words)
const SLIDES = [
  { img: "images/p10.jpg", kicker: "Everyday Luxury", title: "Comfort you can wear from <em>morning to midnight</em>", text: "Premium fabrics, great discounts, and styles for every lady." },
  { img: "images/p9.jpg", kicker: "Shop More, Save More", title: "Festive <em>anarkali elegance</em>, made to be remembered", text: "Flowing silhouettes and delicate embroidery for every celebration." },
  { img: "images/p1.jpg", kicker: "Style · Fashion · Elegance", title: "Heirloom <em>embroidery</em> for every celebration", text: "Rich plum and gold suits finished with fine handwork." },
  { img: "images/p2.jpg", kicker: "New Season", title: "Soft <em>pintucks</em> and floral threadwork", text: "Light, graceful anarkalis for festive days and every day." },
];
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const rs = (n) => "₹" + n.toLocaleString("en-IN");
const wa = (t) => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(t)}`;
// Search matches name, category and fabric in any word order ("cotton anarkali" works)
const matches = (p, q) => q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => `${p.name} ${p.cat} ${p.fabric}`.toLowerCase().includes(w));
// const disc = (p) => Math.round((1 - p.price / p.mrp) * 100);

// ============ 2. STATE (what the page remembers) ============
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let cart = load("sk-cart", []), wish = load("sk-wish", []), user = load("sk-user", null);
let filter = "All", query = "", onlyOffers = false, slide = 0, authMode = "login";
const $ = (s) => document.querySelector(s);
const save = () => { try { localStorage.setItem("sk-cart", JSON.stringify(cart)); localStorage.setItem("sk-wish", JSON.stringify(wish)); localStorage.setItem("sk-user", JSON.stringify(user)); } catch {} };

// ============ 3. HERO BANNER (auto-sliding, gold podium under the photo) ============
function renderHero() {
  $("#top").innerHTML = SLIDES.map((s, k) => `
    <div class="slide${k === 0 ? " on" : ""}"><div class="wrap hero-in">
      <div class="hero-txt">
        <span class="kick">${s.kicker}</span><h1>${s.title}</h1><p>${s.text}</p>
        <div class="feat"><span><i><svg class="ic"><use href="#i-leaf"/></svg></i>Premium<br>Fabrics</span><span><i><svg class="ic"><use href="#i-person"/></svg></i>Trendy<br>Designs</span><span><i><svg class="ic"><use href="#i-shield"/></svg></i>Secure<br>Payments</span><span><i><svg class="ic"><use href="#i-truck"/></svg></i>Fast<br>Delivery</span></div>
        <div class="cta"><button class="btn big" data-open="All"><svg class="ic"><use href="#i-bag"/></svg>Shop Now →</button><a class="btn ghost big" href="#signature"><svg class="ic"><use href="#i-sparkle"/></svg>Signature Pieces</a></div>
      </div>
      <div class="stagebox">
        <svg class="rib" viewBox="0 0 700 420" aria-hidden="true"><defs><linearGradient id="rg${k}" x1="0" x2="1"><stop offset="0" stop-color="#f6d57e" stop-opacity="0"/><stop offset=".55" stop-color="#f6dc8e"/><stop offset="1" stop-color="#f6d57e" stop-opacity=".25"/></linearGradient></defs><path d="M10 330C170 420 470 380 690 90" fill="none" stroke="url(#rg${k})" stroke-width="4"/><path d="M40 300C190 390 470 350 650 130" fill="none" stroke="url(#rg${k})" stroke-width="1.5" opacity=".6"/></svg>
        <svg class="vase" viewBox="0 0 140 320" aria-hidden="true"><g stroke="#d9a53a" stroke-width="2" fill="none"><path d="M70 230C60 170 40 120 30 70M72 230C80 160 105 120 112 60M70 230C70 180 66 130 70 90"/></g><g fill="#f08ca8"><circle cx="30" cy="68" r="8"/><circle cx="42" cy="95" r="6"/><circle cx="110" cy="58" r="8"/><circle cx="100" cy="92" r="6"/><circle cx="70" cy="88" r="7"/><circle cx="52" cy="130" r="5"/><circle cx="92" cy="135" r="5"/></g><path d="M52 230h40l-4 80H56z" fill="#d9a53a"/><path d="M52 230h40l-1 14H53z" fill="#f6d57e"/></svg>
        <div class="hero-img"><img src="${s.img}" alt=""></div><div class="pod"></div><i class="petal p1"></i><i class="petal p2"></i><i class="petal p3"></i></div>
    </div></div>`).join("") +
    `<div class="dots">${SLIDES.map((_, k) => `<button aria-label="Slide ${k + 1}" data-slide="${k}" class="${k === 0 ? "on" : ""}"></button>`).join("")}</div>`;
}
function showSlide(i) {
  slide = i;
  document.querySelectorAll(".slide").forEach((el, k) => el.classList.toggle("on", k === i));
  document.querySelectorAll(".dots button").forEach((el, k) => el.classList.toggle("on", k === i));
}
setInterval(() => showSlide((slide + 1) % SLIDES.length), 5500);

// ============ 4. SHOP BY CATEGORY CAROUSEL ============
function renderTypes() {
  $("#track").innerHTML = CATS.map(([n, img, ic]) => `<a class="type" href="#" data-open="${n}"><img src="${img}" alt="${n}"><div class="cap"><svg class="ic"><use href="#i-${ic}"/></svg><span>${n}</span><b>›</b></div></a>`).join("");
}
const track = $("#track");
const slideTypes = (d) => track.scrollBy({ left: d * (track.firstChild.offsetWidth + 18), behavior: "smooth" });
let holdTypes = false; // pause auto-slide while the mouse is on the carousel
track.parentElement.addEventListener("mouseenter", () => (holdTypes = true));
track.parentElement.addEventListener("mouseleave", () => (holdTypes = false));
setInterval(() => {
  if (holdTypes) return;
  const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  end ? track.scrollTo({ left: 0, behavior: "smooth" }) : slideTypes(1);
}, 3200);
track.addEventListener("scroll", () => { // the 3 dots show how far the carousel has moved
  const a = Math.round((track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth)) * 2);
  document.querySelectorAll("#pg i").forEach((d, k) => d.classList.toggle("on", k === a));
});
$("#prev").onclick = () => slideTypes(-1);
$("#next").onclick = () => slideTypes(1);

// ============ 5. SIGNATURE CARDS (your wireframe layout, no flip: click a card to open its category) ============
function renderFlipCards() {
  const order = [9, 1, 2, 3, 5, 6, 8];            // which products appear
  const size = ["c6", "c6", "", "", "", "c8", ""]; // row 1: two wide, row 2: three tall, row 3: wide + narrow
  $("#flipGrid").innerHTML = order.map((id, i) => {
    const p = byId(id), wide = size[i] !== "";
    const front = wide
      ? `<div class="face front wide"><div class="txt"><span class="tagline">${p.cat}</span><h3>${p.name}</h3><span class="vd">View Details →</span></div><img src="${p.img}" alt="${p.name}"></div>`
      : `<div class="face front"><img src="${p.img}" alt="${p.name}"><div class="cap"><span>${p.name}</span><b>→</b></div></div>`;
    return `<div class="card ${size[i]}" data-open="${p.cat}" tabindex="0">${front}</div>`;
  }).join("");
}

// ============ 6. PRODUCT CARDS: 4 on the home page, everything in "View all" ============
const productCard = (p) => `
  <article class="prod"><div class="ph">
    <img src="${p.img}" alt="${p.name}" loading="lazy">
    ${p.tag ? `<span class="badge">${p.tag}</span>` : ""}
    <button class="heart${wish.includes(p.id) ? " on" : ""}" data-heart="${p.id}" aria-label="Wishlist">♥</button>
    <button class="quick" data-add="${p.id}">Add to bag</button></div>
    <h3>${p.name}</h3>
  </article>`;
    
function renderHome() { $("#homeProds").innerHTML = PRODUCTS.filter((p) => p.tag).slice(0, 4).map(productCard).join(""); }
function renderAll() {
  $("#tabs").innerHTML = ["All", ...CATS.map((c) => c[0])].map((c) => `<button data-tab="${c}" class="${c === filter ? "on" : ""}">${c}</button>`).join("");
  let list = PRODUCTS.filter((p) => (filter === "All" || p.cat === filter) && matches(p, query));
  if (onlyOffers) list = [...list].sort((a, b) => disc(b) - disc(a)); // Offers = biggest discount first
  $("#prods").innerHTML = list.map(productCard).join("") || `<p class="none">No pieces found. Try another search or category.</p>`;
}
function openAll(cat = "All", q = "", offers = false) {
  filter = cat; query = q; onlyOffers = offers;
  $("#allSearch").value = q; $("#allTitle").textContent = offers ? "Offers" : cat === "All" ? "All collection" : cat;
  renderAll(); $("#all").classList.add("on"); $("#all").scrollTop = 0; document.body.style.overflow = "hidden";
}
function closeAll() { $("#all").classList.remove("on"); document.body.style.overflow = ""; }


// ============ 7. BAG DRAWER ============
 

function renderCart() {
  const lines = cart.map((c) => ({ ...byId(c.id), qty: c.qty }));

  const msg =
    "Hi S&K Clothing,I would like to order:\n" +
    lines.map((l) => `• ${l.name} × ${l.qty}`).join("\n");

  if ($("#drawer")) {
    $("#drawer").innerHTML = `
      <div class="dh">
        <h3>Your bag</h3>
        <button data-close aria-label="Close">✕</button>
      </div>

      <div class="dl">
        ${lines.length ? lines.map((l) => `
          <div class="line">
            <img src="${l.img}" alt="">
            <div>
              <b>${l.name}</b>
              <div class="qty">
                <button data-qty="${l.id}" data-d="-1">−</button>
                <span>${l.qty}</span>
                <button data-qty="${l.id}" data-d="1">+</button>
              </div>
            </div>
          </div>
        `).join("") : `<p class="none">Your bag is empty.</p>`}
      </div>

      ${lines.length ? `
        <div class="df">
          <a class="btn" href="${wa(msg)}" target="_blank" rel="noreferrer">
            Order on WhatsApp
          </a>
        </div>
      ` : ""}
    `;
  }

  if ($("#bagCount")) {
    $("#bagCount").textContent = cart.reduce((s, c) => s + c.qty, 0);
  }

  save();
}

const openDrawer = (on) => {
  $("#drawer")?.classList.toggle("on", on);
  $("#veil")?.classList.toggle("on", on);
  $("#drawer")?.setAttribute("aria-hidden", !on);
};


// ============ 8. LOGIN / SIGN UP ============

function renderUser() {
  const loginBtn = $("#loginBtn");

  if (loginBtn) {
    loginBtn.textContent = user
      ? `Hi, ${user.name} · Logout`
      : "Login";
  }
}

function setAuth(mode) {
  authMode = mode;

  document.querySelectorAll("[data-auth]").forEach((b) =>
    b.classList.toggle("on", b.dataset.auth === mode)
  );

  if ($("#nameField")) {
    $("#nameField").hidden = mode === "login";
    $("#nameField").required = mode === "signup";
  }

  if ($("#authTitle")) {
    $("#authTitle").textContent = mode === "login"
      ? "Welcome back"
      : "Create your account";
  }

  if ($("#authBtn")) {
    $("#authBtn").textContent = mode === "login"
      ? "Login"
      : "Create account";
  }
}

const openAuth = (on) => {
  $("#authModal")?.classList.toggle("on", on);
  $("#authModal")?.setAttribute("aria-hidden", !on);
};

// Safe login button event
$("#loginBtn")?.addEventListener("click", () => {
  if (user) {
    user = null;
    renderUser();
    save();
  } else {
    setAuth("login");
    openAuth(true);
  }
});

// Safe authentication form
$("#authForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const f = e.target.elements;

  user = {
    name: (
      authMode === "signup"
        ? f.name.value
        : f.id.value.split("@")[0]
    ).trim().split(" ")[0] || "Guest"
  };

  e.target.reset();
  renderUser();
  save();
  openAuth(false);
});


// ============ 9. CLICK EVENTS ============

document.addEventListener("click", (e) => {

  const t = e.target;
  const q = (s) => t.closest(s);

  if (q("[data-open]")) {

    e.preventDefault();
    openAll(q("[data-open]").dataset.open);

  } else if (q("[data-offers]")) {

    e.preventDefault();
    openAll("All", "", true);

  } else if (q("[data-add]")) {

    const id = +q("[data-add]").dataset.add;
    const line = cart.find((c) => c.id === id);

    if (line) {
      line.qty++;
    } else {
      cart.push({ id, qty: 1 });
    }

    renderCart();
    openDrawer(true);

  } else if (q("[data-heart]")) {

    const id = +q("[data-heart]").dataset.heart;

    wish = wish.includes(id)
      ? wish.filter((x) => x !== id)
      : [...wish, id];

    renderHome();
    renderAll();
    renderCart();

  } else if (q("[data-tab]")) {

    filter = q("[data-tab]").dataset.tab;
    onlyOffers = false;
    renderAll();

  } else if (q("[data-qty]")) {

    const line = cart.find(
      (c) => c.id === +q("[data-qty]").dataset.qty
    );

    if (line) {
      line.qty += +q("[data-qty]").dataset.d;
      cart = cart.filter((c) => c.qty > 0);
      renderCart();
    }

  } else if (q("[data-slide]")) {

    showSlide(+q("[data-slide]").dataset.slide);

  } else if (q("[data-auth]")) {

    setAuth(q("[data-auth]").dataset.auth);

  } else if (q("[data-close-all]")) {

    closeAll();

  } else if (
    q("[data-close-modal]") ||
    t === $("#authModal")
  ) {

    openAuth(false);

  } else if (
    q("[data-close]") ||
    t === $("#veil")
  ) {

    openDrawer(false);

  }
});

// Safe bag button
$("#bagBtn")?.addEventListener("click", () => {
  openDrawer(true);
});


// ============ 10. SEARCH ============

// Desktop search
$("#search")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.value.trim()) {

    openAll("All", e.target.value.trim());
    e.target.value = "";

  }
});

// Collection search
$("#allSearch")?.addEventListener("input", (e) => {
  query = e.target.value;
  renderAll();
});


// ============ KEYBOARD SHORTCUTS ============

document.addEventListener("keydown", (e) => {

  if (
    (e.ctrlKey || e.metaKey) &&
    e.key.toLowerCase() === "k"
  ) {

    if ($("#search")) {
      e.preventDefault();
      $("#search").focus();
    }

  }

  if (e.key === "Escape") {
    closeAll();
    openDrawer(false);
    openAuth(false);
  }

});


// ============ MOBILE MENU ============

$("#burger")?.addEventListener("click", () => {
  $("#nav")?.classList.toggle("open");
});

$("#nav")?.addEventListener("click", (e) => {
  if (!e.target.closest(".msearch")) {
    $("#nav")?.classList.remove("open");
  }
});

// Mobile search
$("#msearch")?.addEventListener("keydown", (e) => {

  if (e.key === "Enter" && e.target.value.trim()) {

    openAll("All", e.target.value.trim());
    e.target.value = "";

    $("#nav")?.classList.remove("open");

  }

});


// ============ CONTACT FORM ============

$("#contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const f = e.target.elements;

  window.open(
    wa(`Hi S&K Clothing, I am ${f.name.value} (${f.phone.value}). ${f.msg.value}`),
    "_blank"
  );

  e.target.reset(); // clears name, phone and message
});


// ============ FOOTER YEAR ============

if ($("#year")) {
  $("#year").textContent = new Date().getFullYear();
}


// ============ SCROLL ANIMATION ============

const io = "IntersectionObserver" in window
  ? new IntersectionObserver((es) => {

      es.forEach((en) => {

        if (en.isIntersecting) {

          en.target.classList.add("in");
          io.unobserve(en.target);

        }

      });

    }, { threshold: 0.1 })
  : null;


function initReveal() {

  if (io) {

    document.querySelectorAll(
      ".head,.type,#homeProds .prod,.rev blockquote,.sv>div,.fl,.arch,.box"
    ).forEach((el) => {

      el.classList.add("rv");
      io.observe(el);

    });

  }

}


// ============ SAFE HEADER SCROLL EFFECT ============

addEventListener("scroll", () => {

  $(".hdr")?.classList.toggle("sc", scrollY > 30);

}, { passive: true });


// ============ INITIALIZE WEBSITE ============

renderHero();
renderTypes();
renderFlipCards();
renderHome();
renderAll();
renderCart();
renderUser();
initReveal();
x