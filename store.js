/* =====================================================================
   BlockChamp store - all settings and packages are in this file.
   Change a price or text here, save, and the website updates.
   ===================================================================== */

const STORE = {
  comingSoon: false,                                  // true = "coming soon", nobody can buy. false = the store is open
  tebexToken: "128uw-e733219831ec3f0bd49653ad5112b27c9131295e",            // Tebex > Integrations > API Keys > PUBLIC token (never the private key!)
  ip: "play.blockchamp.xyz",            // server IP (Copy IP button)
  discord: "https://discord.gg/NACUkEfXJg",          // your Discord invite link
  discordCode: "NACUkEfXJg",                         // only the code part, for the member count
  currency: "$",
  // list of patrons, the BlockHeroPatron plugin keeps this up to date
  patrons: "https://raw.githubusercontent.com/bramios/blockchamp-data/main/patrons.json"
};

// Sale: shows the lower prices and a timer, and stops by itself. +01:00 = Dutch winter time.
// This only changes what the website SHOWS. Make the same sale in Tebex too (Engagement > Sales)!
const SALE = {
  percent: 25,
  start: "2026-12-31T21:00:00+01:00",
  end:   "2027-01-01T00:00:00+01:00",
  title: "NEW YEAR'S SALE"
};

// Vote page: one button per site
const VOTE_SITES = [
  { name: "Minecraft-MP", url: "https://minecraft-mp.com/server/368716/vote/" },
  { name: "MinecraftServers.org", url: "https://minecraftservers.org/vote/697994" },
  { name: "Minecraft Buzz", url: "https://minecraft.buzz/vote/blockchamp" },
  { name: "Minelist", url: "https://minelist.io/blockchamp/vote" },
  { name: "Minecraft Server List", url: "https://minecraft-server-list.com/server/526305/#vote" }
];
const VOTE_INTRO = "Vote on every site, every day. Each vote gives you $10,000 in-game.";

// Patron page
const PATRON_INTRO = "Spend a total of $500 on the store and become a Patron. Type /patron in-game to see your progress.";
const PATRON_PERKS = ["Patron prefix", "All Demigod perks", "1 Dragon Key every month", "Your name on this page"];

// Each package: id = the Tebex package id
const CATEGORIES = [
  {
    key: "ranks", title: "Ranks", color: "#12a8f2", icon: "img/card-ranks.png",
    intro: "Permanent ranks. Every rank also gets everything from the ranks below it.",
    packages: [
      { id: 7909291, name: "Hero", price: 9.99, img: "img/rank_hero.png",
        perks: ["[HERO] prefix", "3 homes", "/kit hero every 2 days", "/hat /workbench /trash", "/anvil /echest /feed", "Hero daily reward"] },
      { id: 7909293, name: "Paladin", price: 24.99, img: "img/rank_paladin.png",
        perks: ["Everything from Hero", "[PALADIN] prefix", "5 homes", "/kit paladin every 3 days", "/repair /near", "/grindstone /stonecutter /smithingtable", "Paladin daily reward"] },
      { id: 7909296, name: "Champion", price: 49.99, img: "img/rank_champion.png",
        perks: ["Everything from Paladin", "[CHAMPION] prefix", "7 homes", "/kit champion every 5 days", "/heal /back", "/enchanttable /rename", "Champion daily reward"] },
      { id: 7909297, name: "Demigod", price: 89.99, img: "img/rank_demigod.png", tag: "BEST",
        perks: ["Everything from Champion", "[DEMIGOD] prefix", "10 homes", "/kit demigod every 7 days", "/top /glow /lore", "Demigod daily reward"] }
    ]
  },
  {
    key: "upgrades", title: "Rank Upgrades", color: "#25b84a", icon: "img/card-upgrades.png",
    intro: "Already have a rank? Only pay the difference. You keep everything you had.",
    packages: [
      { id: 7909300, name: "Hero > Paladin", price: 14.99, img: "img/rank_paladin.png",
        perks: ["Needs the Hero rank", "Get all Paladin perks right away"] },
      { id: 7909301, name: "Paladin > Champion", price: 24.99, img: "img/rank_champion.png",
        perks: ["Needs the Paladin rank", "Get all Champion perks right away"] },
      { id: 7909304, name: "Champion > Demigod", price: 39.99, img: "img/rank_demigod.png",
        perks: ["Needs the Champion rank", "Get all Demigod perks right away"] }
    ]
  },
  {
    key: "gems", title: "Gems", color: "#8b4dff", icon: "img/card-gems.png",
    intro: "The rarest currency on BlockChamp. Spend them in the Gem Store and the Night Market, or trade them with other players. You must be online to receive them.",
    packages: [
      { id: 7909306, name: "10 Gems", price: 9.99, img: "img/gems_10.png", perks: ["Straight to your balance"] },
      { id: 7909307, name: "25 Gems", price: 24.99, img: "img/gems_25.png", perks: ["Straight to your balance"] },
      { id: 7909309, name: "60 Gems", price: 54.99, img: "img/gems_60.png", perks: ["Straight to your balance"] },
      { id: 7909310, name: "100 Gems", price: 89.99, img: "img/gems_100.png", tag: "BEST VALUE", perks: ["Straight to your balance"] }
    ]
  },
  {
    key: "keys", title: "Crate Keys", color: "#f2780f", icon: "img/card-crates.png",
    intro: "Open them at spawn. You must be online to receive keys.",
    packages: [
      { id: 7909313, name: "1x Hearts Key", price: 3.99, img: "img/key_hearts_1.png", perks: ["Extra hearts and lifesteal items"] },
      { id: 7909316, name: "5x Hearts Key", price: 14.99, img: "img/key_hearts_5.png", perks: ["Extra hearts and lifesteal items"] },
      { id: 7909318, name: "1x Luxury Key", price: 4.99, img: "img/key_luxury_1.png", perks: ["Luxury netherite set and rare loot"] },
      { id: 7909319, name: "5x Luxury Key", price: 19.99, img: "img/key_luxury_5.png", perks: ["Luxury netherite set and rare loot"] },
      { id: 7909321, name: "1x Eternal Key", price: 6.99, img: "img/key_eternal_1.png", perks: ["Eternal set, weapons and multitools"] },
      { id: 7909322, name: "5x Eternal Key", price: 24.99, img: "img/key_eternal_5.png", perks: ["Eternal set, weapons and multitools"] },
      // -1 to -4 = put the Tebex package id here. The button says COMING SOON until you do.
      { id: -1, name: "1x Lunar Key", price: 8.99, img: "img/key_lunar_1.png", perks: ["Serpent weapons, tools and armor"] },
      { id: -2, name: "5x Lunar Key", price: 39.99, img: "img/key_lunar_5.png", perks: ["Serpent weapons, tools and armor"] },
      { id: -3, name: "1x Angels vs Demons Key", price: 8.99, img: "img/key_avd_1.png", tag: "NEW", perks: ["Angel and demon gear, tags and join messages"] },
      { id: -4, name: "5x Angels vs Demons Key", price: 39.99, img: "img/key_avd_5.png", tag: "HOT", perks: ["Angel and demon gear, tags and join messages"] }
    ]
  }
];

/* ============================ no need to edit below ============================ */

// Test the store while it says "coming soon": open  https://store.blockchamp.xyz/?test  (only works in that browser tab)
try {
  if (new URLSearchParams(location.search).has("test")) sessionStorage.setItem("bc-test", "1");
  if (sessionStorage.getItem("bc-test")) STORE.comingSoon = false;
} catch {}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => STORE.currency + n.toFixed(2);

const saleOn = () => SALE.percent > 0 && Date.now() >= Date.parse(SALE.start) && Date.now() < Date.parse(SALE.end);
const onSale = saleOn();                              // the page reloads when the sale starts or stops
const now = p => onSale ? Math.round(p.price * (100 - SALE.percent) + 1e-6) / 100 : p.price;

function sale() {
  return onSale ? `<div class="soon sale"><b>${esc(SALE.title)}: ${SALE.percent}% OFF EVERYTHING</b><span>Ends in <strong id="saletime"></strong></span></div>` : "";
}

function saleClock() {
  if (saleOn() !== onSale) { if (!busy) location.reload(); return; }
  const el = document.getElementById("saletime");
  if (!el) return;
  const s = Math.max(0, Math.floor((Date.parse(SALE.end) - Date.now()) / 1000)), two = n => String(n).padStart(2, "0");
  el.textContent = two(Math.floor(s / 3600)) + ":" + two(Math.floor(s / 60) % 60) + ":" + two(s % 60);
}

function header(active) {
  const nav = [["STORE", "index.html", "store"], ["PATRONS", "patrons.html", "patrons"], ["VOTE", "vote.html", "vote"], ["DISCORD", STORE.discord, "discord"]];
  return `
  <header class="top">
    <nav class="nav">${nav.map(([t, h, k]) => `<a href="${esc(h)}"${k === active ? ' class="on"' : ""}>${t}</a>`).join("")}</nav>
    <div class="bar">
      <div class="side">
        <button class="circle" id="play" title="Copy IP"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
        <div><div class="lbl">PLAY NOW <span class="pill" id="players">--</span></div>
        <button class="sub" id="ip">Copy IP</button></div>
      </div>
      <a class="logo" href="index.html"><img src="img/logo.png" alt="BlockChamp"></a>
      <div class="side r">
        <div><div class="lbl"><span class="pill" id="members">--</span> DISCORD</div>
        <a class="sub" href="${esc(STORE.discord)}" target="_blank" rel="noopener">Join Now</a></div>
        <a class="circle" href="${esc(STORE.discord)}" target="_blank" rel="noopener" title="Discord"><svg viewBox="0 0 24 24"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.6 19.6 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.8 19.8 0 0 0 6 3l1.3-2.1a12.8 12.8 0 0 1-2-1l.5-.4a14.1 14.1 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.7 19.7 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg></a>
      </div>
    </div>
    <div class="edge"></div>
  </header>`;
}

function footer() {
  return `<footer class="foot">
    <p>BLOCKCHAMP</p>
    <small>Payments and delivery are handled by Tebex. Prices exclude VAT, which is added at checkout. Not affiliated with Mojang or Microsoft.</small>
  </footer>`;
}

function soon() {
  return STORE.comingSoon ? `<div class="soon"><b>STORE COMING SOON</b><span>You can look around already, but you can't buy anything yet. Join our Discord to hear when it opens.</span>
    <a href="${esc(STORE.discord)}" target="_blank" rel="noopener">JOIN DISCORD</a></div>` : "";
}

function home() {
  const [ranks, upgrades, gems, keys] = CATEGORIES;
  const card = (c, cls, sub = "CLICK TO BROWSE") => `
    <a class="card ${cls}" href="${c.key}.html" style="--c:${c.color}">
      ${c.key === "keys" ? '<span class="tab" title="Popular"><svg viewBox="0 0 24 24"><path d="M13.5.7s.7 2.6.7 4.7c0 2-1.3 3.6-3.3 3.6S7.4 7.4 7.4 5.4l.03-.4C5.4 7.4 4 10.6 4 14a8 8 0 0 0 16 0c0-5.4-2.6-10.2-6.5-13.3ZM11.7 20c-1.8 0-3.2-1.4-3.2-3.1 0-1.6 1-2.8 2.8-3.1 1.8-.4 3.6-1.2 4.7-2.6.4 1.3.6 2.7.6 4.1 0 2.6-2.2 4.7-4.9 4.7Z"/></svg></span>' : ""}
      <img src="${c.icon}" alt="">
      <div><h2>${esc(c.title.toUpperCase())}</h2><p>${sub}</p></div>
    </a>`;
  return `<main class="wrap">
    ${soon()}${sale()}
    <div class="grid">
      ${card(ranks, "big")}
      ${card(keys, "")}
      ${card(gems, "")}
      ${card(upgrades, "wide", "ONLY PAY THE DIFFERENCE")}
    </div>
  </main>`;
}

function category(key) {
  const c = CATEGORIES.find(x => x.key === key);
  return `<main class="wrap">
    ${soon()}${sale()}
    <div class="crumbs"><a href="index.html">STORE</a> / ${esc(c.title.toUpperCase())}</div>
    <div class="cathead" style="--c:${c.color}">
      <img src="${c.icon}" alt="">
      <div><h1>${esc(c.title.toUpperCase())}</h1><p>${esc(c.intro)}</p></div>
    </div>
    <div class="pkgs">
      ${c.packages.map(p => `
        <div class="pkg" style="--c:${c.color}">
          ${p.tag ? `<span class="ptag">${esc(p.tag)}</span>` : ""}
          <img src="${p.img}" alt="${esc(p.name)}">
          <h3>${esc(p.name)}</h3>
          <ul>${p.perks.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="price">${onSale ? `<s>${money(p.price)}</s> ` : ""}${money(now(p))}</div>
          ${STORE.comingSoon || p.id < 0 ? '<button class="buy" disabled>COMING SOON</button>' : `<button class="buy" data-add="${p.id}">ADD TO CART</button>`}
        </div>`).join("")}
    </div>
  </main>`;
}

function vote() {
  return `<main class="wrap">
    <div class="cathead" style="--c:#12a8f2"><div><h1>VOTE</h1><p>${esc(VOTE_INTRO)}</p></div></div>
    <div class="votes">
      ${VOTE_SITES.map((v, i) => `<a class="vote" href="${esc(v.url)}" target="_blank" rel="noopener"><b>${i + 1}</b><span>${esc(v.name)}</span><em>VOTE</em></a>`).join("")}
    </div>
  </main>`;
}

function patrons() {
  return `<main class="wrap">
    <div class="cathead" style="--c:#d92fa8"><div><h1>PATRONS</h1><p>${esc(PATRON_INTRO)}</p></div></div>
    <ul class="perks">${PATRON_PERKS.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <h2 class="ptitle">OUR PATRONS <span class="pill" id="pcount" hidden></span></h2>
    <div class="patrons" id="patrons" role="status"><p class="pempty">Loading...</p></div>
  </main>`;
}

async function loadPatrons() {
  const box = document.getElementById("patrons");
  try {
    const res = await fetch(STORE.patrons);
    if (!res.ok && res.status !== 404) throw new Error();
    const list = res.ok ? (await res.json()).patrons : [];               // 404 = there is no list yet
    if (!list.length) { box.innerHTML = '<p class="pempty">No patrons yet. You can be the first one!</p>'; return; }
    const day = s => new Date(s + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    box.innerHTML = list.map(p => `
      <div class="patron">
        <img src="https://mc-heads.net/avatar/${encodeURIComponent(p.uuid)}/64" alt="" width="64" height="64" loading="lazy">
        <div><strong>${esc(p.name)}</strong><span>Since ${esc(day(p.since))}</span></div>
      </div>`).join("");
    const n = document.getElementById("pcount");
    n.textContent = list.length;
    n.hidden = false;
  } catch {
    box.innerHTML = '<p class="pempty">The list can\'t load right now. Try again later.</p>';
  }
}

function page(key) {
  const extra = { vote, patrons }[key];
  document.body.innerHTML = header(extra ? key : "store") + (extra ? extra() : key ? category(key) : home()) + footer();
  if (!STORE.comingSoon) startCart();
  if (key === "patrons") loadPatrons();
  saleClock();
  setInterval(saleClock, 1000);
  const copy = () => {
    navigator.clipboard.writeText(STORE.ip).then(() => {
      const el = document.getElementById("ip");
      el.textContent = "Copied!";
      setTimeout(() => (el.textContent = "Copy IP"), 1500);
    }).catch(() => {});
  };
  document.getElementById("play").onclick = copy;
  document.getElementById("ip").onclick = copy;
  fetch("https://api.mcsrvstat.us/3/" + STORE.ip).then(r => r.json())
    .then(d => { if (d.players) document.getElementById("players").textContent = d.players.online; }).catch(() => {});
  fetch("https://discord.com/api/v9/invites/" + STORE.discordCode + "?with_counts=true").then(r => r.json())
    .then(d => { if (d.approximate_member_count) document.getElementById("members").textContent = d.approximate_member_count; }).catch(() => {});
}

/* ============================ shopping cart ============================ */

const PACKS = new Map(CATEGORIES.flatMap(c => c.packages.map(p => [p.id, { ...p, cat: c.key }])));
const ONE_ONLY = ["ranks", "upgrades"];               // you can't buy the same rank twice
const API = "https://headless.tebex.io/api/";
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let cart = [];                                        // [{ id, qty }]
let busy = false;

function startCart() {
  const paid = new URLSearchParams(location.search).has("paid");
  if (paid) { save("bc-cart", []); history.replaceState(null, "", location.pathname); }
  const saved = load("bc-cart", []);
  cart = Array.isArray(saved) ? saved.filter(i => i && PACKS.has(i.id) && i.qty > 0) : [];

  document.body.insertAdjacentHTML("beforeend", `
    <button class="cartbtn" id="cartbtn">CART <b id="cartcount">0</b></button>
    <dialog class="cart" id="cart" aria-label="Shopping cart">
      <div class="carthead"><h2>YOUR CART</h2><button id="cartclose" aria-label="Close cart">X</button></div>
      <p class="note" id="cartnote" role="status"></p>
      <div id="cartitems"></div>
      <form id="cartform">
        <div class="total"><span>TOTAL</span><span id="carttotal"></span></div>
        <small>VAT is added at checkout.</small>
        <label for="mcname">Your Minecraft name</label>
        <input id="mcname" autocomplete="off" spellcheck="false" maxlength="17" placeholder="Steve">
        <p class="err" id="carterr" role="alert"></p>
        <button class="buy" id="checkout">CHECKOUT</button>
      </form>
    </dialog>`);

  const box = document.getElementById("cart");
  const name = document.getElementById("mcname");
  name.value = String(load("bc-name", ""));
  name.oninput = () => save("bc-name", name.value.trim());
  document.getElementById("cartbtn").onclick = () => openCart("");
  document.getElementById("cartclose").onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };          // click next to the cart closes it
  document.getElementById("cartform").onsubmit = e => { e.preventDefault(); checkout(); };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-add],[data-plus],[data-minus],[data-del]");
    if (!b || busy) return;
    if (b.dataset.add) return add(+b.dataset.add);
    const id = +(b.dataset.plus || b.dataset.minus || b.dataset.del);
    const item = cart.find(i => i.id === id);
    if (!item) return;
    if (b.dataset.plus) item.qty = Math.min(99, item.qty + 1);
    if (b.dataset.minus) item.qty--;
    if (b.dataset.del) item.qty = 0;
    cart = cart.filter(i => i.qty > 0);
    drawCart();
  });
  window.addEventListener("pageshow", e => { if (e.persisted) { setBusy(false); } });   // back button from checkout
  drawCart();
  if (paid) openCart("Payment done. Thank you! Join the server to get your items.");
}

function add(id) {
  const p = PACKS.get(id);
  if (!p) return;
  let note = p.name + " added.";
  const item = cart.find(i => i.id === id);
  if (item && ONE_ONLY.includes(p.cat)) note = p.name + " is already in your cart.";
  else if (item) item.qty = Math.min(99, item.qty + 1);
  else {
    if (p.cat === "ranks") {                          // a higher rank already includes the lower ones
      const old = cart.find(i => PACKS.get(i.id).cat === "ranks");
      if (old) { note = PACKS.get(old.id).name + " was swapped for " + p.name + "."; cart = cart.filter(i => i !== old); }
    }
    cart.push({ id, qty: 1 });
  }
  drawCart();
  openCart(note);
}

function openCart(note) {
  document.getElementById("cartnote").textContent = note;
  document.getElementById("carterr").textContent = "";
  const box = document.getElementById("cart");
  if (!box.open) box.showModal();
}

function drawCart() {
  save("bc-cart", cart);
  document.getElementById("cartcount").textContent = cart.reduce((n, i) => n + i.qty, 0);
  document.getElementById("cartform").hidden = !cart.length;
  document.getElementById("carttotal").textContent = money(cart.reduce((n, i) => n + now(PACKS.get(i.id)) * i.qty, 0));
  document.getElementById("cartitems").innerHTML = cart.length ? cart.map(i => {
    const p = PACKS.get(i.id);
    return `<div class="item">
      <img src="${p.img}" alt="">
      <div><strong>${esc(p.name)}</strong><span>${money(now(p) * i.qty)}</span></div>
      ${ONE_ONLY.includes(p.cat) ? "" : `<div class="qty"><button data-minus="${p.id}" aria-label="One less ${esc(p.name)}">-</button><b>${i.qty}</b><button data-plus="${p.id}" aria-label="One more ${esc(p.name)}">+</button></div>`}
      <button class="del" data-del="${p.id}" aria-label="Remove ${esc(p.name)}">X</button>
    </div>`;
  }).join("") : '<p class="empty">Your cart is empty.</p>';
}

function setBusy(on) {
  busy = on;
  const b = document.getElementById("checkout");
  b.disabled = on;
  b.textContent = on ? "LOADING..." : "CHECKOUT";
}

async function tebex(path, body) {
  let res;
  try {
    res = await fetch(API + path, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
  } catch { throw new Error("Can't reach Tebex right now. Try again in a minute."); }
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d.detail || d.error_message || d.message || d.title || "Tebex error " + res.status);
  return d.data || d;
}

// Makes a Tebex basket with everything in the cart, then opens the Tebex payment page
async function checkout() {
  const err = document.getElementById("carterr");
  const user = document.getElementById("mcname").value.trim();
  err.textContent = "";
  if (STORE.comingSoon || busy || !cart.length) return;
  if (!/^\.?[A-Za-z0-9_]{3,16}$/.test(user)) { err.textContent = "Fill in your exact Minecraft name."; return; }
  if (STORE.tebexToken.startsWith("PASTE")) { err.textContent = "The store is not open yet. (Owner: add your Tebex public token in store.js)"; return; }
  setBusy(true);
  try {
    const home = new URL("index.html", location.href).href;
    const basket = await tebex("accounts/" + encodeURIComponent(STORE.tebexToken) + "/baskets",
      { username: user, complete_url: home + "?paid=1", cancel_url: home, complete_auto_redirect: true });
    let url = basket.links && basket.links.checkout;
    for (const i of cart) {
      try {
        const b = await tebex("baskets/" + basket.ident + "/packages", { package_id: i.id, quantity: i.qty });
        url = (b.links && b.links.checkout) || url;
      } catch (e) { throw new Error(PACKS.get(i.id).name + ": " + e.message); }
    }
    if (!url) throw new Error("Tebex did not send a payment page.");
    location.href = url;
  } catch (e) {
    err.textContent = e.message;
    setBusy(false);
  }
}
