// ============ 1. ALL EDITABLE CONTENT (brand, products, categories, slides) ============
const BRAND = { name: "S&K Clothing", tagline: "Style · Fashion · Elegance", slogan: "Shop More, Save More.", phone: "+91 6301432430", whatsapp: "916301432430" };

// Products. Prices are PLACEHOLDERS: replace with your real prices.
// cat must be one of your 6 clothing types (see CATS below)
const PRODUCTS = [
  { id: 1, name: "Plum Zardosi Anarkali", cat: "Ethnic Suit", img: "images/p1.jpg", price: 3499, mrp: 4999, tag: "Bestseller", fabric: "Silk-blend kurta with zardosi yoke and floral organza dupatta" },
  { id: 2, name: "Rosewood Floral Anarkali Set", cat: "Ethnic Gown", img: "images/p2.jpg", price: 2799, mrp: 3999, tag: "New", fabric: "Soft mul cotton with pintucks, tiny floral motifs and a tasselled dupatta" },
  { id: 3, name: "Olive Rose Embroidered Kurta Set", cat: "Designer Kurta Set", img: "images/p3.jpg", price: 1899, mrp: 2799, tag: "", fabric: "Cotton blend with lace neckline and thread-work roses" },
  { id: 4, name: "Marigold Heritage Print Suit", cat: "Ethnic Suit", img: "images/p4.jpg", price: 2999, mrp: 4299, tag: "New", fabric: "Digital-print lawn with a paisley border dupatta" },
  { id: 5, name: "Sage Chikankari Suit with Net Dupatta", cat: "Ethnic Suit", img: "images/p5.jpg", price: 2599, mrp: 3699, tag: "", fabric: "Linen-feel kurta with white thread yoke and embroidered net dupatta" },
  { id: 6, name: "Wine and Cocoa Pleated Anarkali", cat: "Ethnic Gown", img: "images/p6.jpg", price: 2299, mrp: 3299, tag: "", fabric: "Flowing rayon pleats with a mirror-work gold yoke" },
  { id: 7, name: "Mint Elephant Print Suit", cat: "Designer Kurta Set", img: "images/p7.jpg", price: 2699, mrp: 3899, tag: "Bestseller", fabric: "Cotton slub with elephant and palm motifs and a printed dupatta" },
  { id: 8, name: "Violet Block Print Cotton Set", cat: "Designer Kurta Set", img: "images/p8.jpg", price: 1599, mrp: 2299, tag: "", fabric: "Breathable hand-block style cotton, ideal for everyday wear" },
  { id: 9, name: "Teal Hand-Work Anarkali", cat: "Ethnic Gown", img: "images/p9.jpg", price: 3299, mrp: 4699, tag: "New", fabric: "Georgette-feel flare with embroidered yoke and scalloped dupatta" },
  { id: 10, name: "Magenta and Cocoa Anarkali Set", cat: "Ethnic Gown", img: "images/p10.jpg", price: 2899, mrp: 3999, tag: "", fabric: "Colour-block cotton silk with gota lace border dupatta" },
  { id: 11, name: "Crisp White Shirt and Navy Trousers", cat: "Office Wear", img: "images/p11.jpg", price: 1799, mrp: 2499, tag: "", fabric: "Wrinkle-resistant cotton blend for a sharp, comfortable workday" },
  { id: 12, name: "Cream Linen Kurta", cat: "Linen Kurta", img: "images/p12.jpg", price: 1299, mrp: 1899, tag: "", fabric: "Breathable linen in a soft cream tone for daily wear" },
  { id: 13, name: "Navy Office Dress", cat: "Office Dress", img: "images/p13.jpg", price: 2199, mrp: 2999, tag: "", fabric: "Structured stretch fabric that moves easily through long days" },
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
const disc = (p) => Math.round((1 - p.price / p.mrp) * 100);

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
        <svg class="rib" viewBox="0 0 700 420" aria-hidden="true"><defs><linearGradient id="rg${k}" x1="0" x2="1"><stop offset="0" stop-color="#e8cd82" stop-opacity="0"/><stop offset=".55" stop-color="#f6dc8e"/><stop offset="1" stop-color="#e8cd82" stop-opacity=".25"/></linearGradient></defs><path d="M10 330C170 420 470 380 690 90" fill="none" stroke="url(#rg${k})" stroke-width="4"/><path d="M40 300C190 390 470 350 650 130" fill="none" stroke="url(#rg${k})" stroke-width="1.5" opacity=".6"/></svg>
        <svg class="vase" viewBox="0 0 140 320" aria-hidden="true"><g stroke="#c9a24a" stroke-width="2" fill="none"><path d="M70 230C60 170 40 120 30 70M72 230C80 160 105 120 112 60M70 230C70 180 66 130 70 90"/></g><g fill="#f08ca8"><circle cx="30" cy="68" r="8"/><circle cx="42" cy="95" r="6"/><circle cx="110" cy="58" r="8"/><circle cx="100" cy="92" r="6"/><circle cx="70" cy="88" r="7"/><circle cx="52" cy="130" r="5"/><circle cx="92" cy="135" r="5"/></g><path d="M52 230h40l-4 80H56z" fill="#c9a24a"/><path d="M52 230h40l-1 14H53z" fill="#e8cd82"/></svg>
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

// ============ 5. SIGNATURE FLIP CARDS (your wireframe layout) ============
function renderFlipCards() {
  const order = [9, 1, 2, 3, 5, 6, 8];            // which products appear
  const size = ["c6", "c6", "", "", "", "c8", ""]; // row 1: two wide, row 2: three tall, row 3: wide + narrow
  $("#flipGrid").innerHTML = order.map((id, i) => {
    const p = byId(id), wide = size[i] !== "";
    const front = wide
      ? `<div class="face front wide"><div class="txt"><span class="tagline">${p.cat}</span><h3>${p.name}</h3><span class="vd">View Details →</span></div><img src="${p.img}" alt="${p.name}"></div>`
      : `<div class="face front"><img src="${p.img}" alt="${p.name}"><div class="cap"><span>${p.name}</span><b>→</b></div></div>`;
    const back = `<div class="face back"><h3>${p.name}</h3><hr><p>${p.fabric}</p><b class="price">${rs(p.price)}</b><button class="btn" data-add="${p.id}">Add to bag</button></div>`;
    return `<div class="card ${size[i]}" tabindex="0"><div class="in">${front}${back}</div></div>`;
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
    <p class="pr"><b>${rs(p.price)}</b> <s>${rs(p.mrp)}</s> <em>${disc(p)}% off</em></p></article>`;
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
  const lines = cart.map((c) => ({
    ...byId(c.id),
    qty: c.qty
  }));

  const total = lines.reduce(
    (s, l) => s + l.price * l.qty, 0
  );

  const msg =
    "Hi S&K Clothing, I would like to order:\n" +
    lines.map((l) =>
      `• ${l.name} x${l.qty} (${rs(l.price * l.qty)})`
    ).join("\n") +
    `\nTotal: ${rs(total)}`;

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
              <p>${rs(l.price)}</p>

              <div class="qty">
                <button data-qty="${l.id}" data-d="-1">−</button>
                <span>${l.qty}</span>
                <button data-qty="${l.id}" data-d="1">+</button>
              </div>
            </div>
          </div>
        `).join("") : `
          <p class="none">Your bag is empty.</p>
        `}
      </div>

      ${lines.length ? `
        <div class="df">
          <p>Total <b>${rs(total)}</b></p>
          <a class="btn" href="${wa(msg)}"
             target="_blank" rel="noreferrer">
            Order on WhatsApp
          </a>
        </div>
      ` : ""}
    `;
  }

  // Safe even when header is removed
  if ($("#bagCount")) {
    $("#bagCount").textContent = cart.reduce(
      (s, c) => s + c.qty, 0
    );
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

  } else if (q(".card")) {

    const c = q(".card");
    const was = c.classList.contains("flip");

    document.querySelectorAll(".card.flip")
      .forEach((x) => x.classList.remove("flip"));

    if (!was) {
      c.classList.add("flip");
    }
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
    wa(
      `Hi S&K Clothing, I am ${f.name.value} (${f.phone.value}). ${f.msg.value}`
    ),
    "_blank"
  );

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
