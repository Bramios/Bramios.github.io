/* =====================================================================
   BlockChamp store - all settings and packages are in this file.
   Change a price or text here, save, and the website updates.
   ===================================================================== */

const STORE = {
  tebex: "https://blockchamp.tebex.store",            // your Tebex store
  ip: "euproxy01.beaconhosting.org:8006",            // server IP (Copy IP button)
  discord: "https://discord.gg/NACUkEfXJg",          // your Discord invite link
  discordCode: "NACUkEfXJg",                         // only the code part, for the member count
  currency: "$"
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

// Each package: id = the Tebex package id (the Buy button goes to that package on Tebex)
const CATEGORIES = [
  {
    key: "ranks", title: "Ranks", color: "#12a8f2", icon: "img/card-ranks.png",
    intro: "Permanent ranks. Every rank also gets everything from the ranks below it.",
    packages: [
      { id: 7900280, name: "Hero", price: 9.99, img: "img/rank_hero.png",
        perks: ["[HERO] prefix", "3 homes", "/kit hero every 2 days", "/hat /workbench /trash", "/anvil /echest /feed", "Hero daily reward"] },
      { id: 7900283, name: "Paladin", price: 24.99, img: "img/rank_paladin.png",
        perks: ["Everything from Hero", "[PALADIN] prefix", "5 homes", "/kit paladin every 3 days", "/repair /near", "/grindstone /stonecutter /smithingtable", "Paladin daily reward"] },
      { id: 7900284, name: "Champion", price: 49.99, img: "img/rank_champion.png",
        perks: ["Everything from Paladin", "[CHAMPION] prefix", "7 homes", "/kit champion every 5 days", "/heal /back", "/enchanttable /rename", "Champion daily reward"] },
      { id: 7900286, name: "Demigod", price: 89.99, img: "img/rank_demigod.png", tag: "BEST",
        perks: ["Everything from Champion", "[DEMIGOD] prefix", "10 homes", "/kit demigod every 7 days", "/top /glow /lore", "Demigod daily reward"] }
    ]
  },
  {
    key: "upgrades", title: "Rank Upgrades", color: "#25b84a", icon: "img/card-upgrades.png",
    intro: "Already have a rank? Only pay the difference. You keep everything you had.",
    packages: [
      { id: 7900292, name: "Hero > Paladin", price: 14.99, img: "img/rank_paladin.png",
        perks: ["Needs the Hero rank", "Get all Paladin perks right away"] },
      { id: 7900298, name: "Paladin > Champion", price: 24.99, img: "img/rank_champion.png",
        perks: ["Needs the Paladin rank", "Get all Champion perks right away"] },
      { id: 7900301, name: "Champion > Demigod", price: 39.99, img: "img/rank_demigod.png",
        perks: ["Needs the Champion rank", "Get all Demigod perks right away"] }
    ]
  },
  {
    key: "gems", title: "Gems", color: "#8b4dff", icon: "img/card-gems.png",
    intro: "The rarest currency on BlockChamp. Spend them in the Gem Store and the Night Market, or trade them with other players. You must be online to receive them.",
    packages: [
      { id: 7900314, name: "10 Gems", price: 9.99, img: "img/gems_10.png", perks: ["Straight to your balance"] },
      { id: 7900315, name: "25 Gems", price: 24.99, img: "img/gems_25.png", perks: ["Straight to your balance"] },
      { id: 7900318, name: "60 Gems", price: 54.99, img: "img/gems_60.png", perks: ["Straight to your balance"] },
      { id: 7900322, name: "100 Gems", price: 89.99, img: "img/gems_100.png", tag: "BEST VALUE", perks: ["Straight to your balance"] }
    ]
  },
  {
    key: "keys", title: "Crate Keys", color: "#f2780f", icon: "img/card-crates.png",
    intro: "Open them at spawn. You must be online to receive keys.",
    packages: [
      { id: 7900328, name: "1x Hearts Key", price: 3.99, img: "img/key_hearts_1.png", perks: ["Extra hearts and lifesteal items"] },
      { id: 7900329, name: "5x Hearts Key", price: 14.99, img: "img/key_hearts_5.png", perks: ["Extra hearts and lifesteal items"] },
      { id: 7900331, name: "1x Luxury Key", price: 4.99, img: "img/key_luxury_1.png", perks: ["Luxury netherite set and rare loot"] },
      { id: 7900332, name: "5x Luxury Key", price: 19.99, img: "img/key_luxury_5.png", perks: ["Luxury netherite set and rare loot"] },
      { id: 7900334, name: "1x Eternal Key", price: 6.99, img: "img/key_eternal_1.png", perks: ["Eternal set, weapons and multitools"] },
      { id: 7900337, name: "5x Eternal Key", price: 24.99, img: "img/key_eternal_5.png", perks: ["Eternal set, weapons and multitools"] },
      { id: 7900341, name: "1x Dragon Key", price: 8.99, img: "img/key_dragon_1.png", perks: ["Dragon gear, tags and join messages"] },
      { id: 7900345, name: "5x Dragon Key", price: 39.99, img: "img/key_dragon_5.png", tag: "HOT", perks: ["Dragon gear, tags and join messages"] }
    ]
  }
];

/* ============================ no need to edit below ============================ */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => STORE.currency + n.toFixed(2);
const buyUrl = id => STORE.tebex + "/package/" + id;

function header(active) {
  const nav = [["STORE", "index.html", "store"], ["VOTE", "vote.html", "vote"], ["DISCORD", STORE.discord, "discord"]];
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

function home() {
  const [ranks, upgrades, gems, keys] = CATEGORIES;
  const card = (c, cls, sub = "CLICK TO BROWSE") => `
    <a class="card ${cls}" href="${c.key}.html" style="--c:${c.color}">
      ${c.key === "keys" ? '<span class="tab" title="Popular"><svg viewBox="0 0 24 24"><path d="M13.5.7s.7 2.6.7 4.7c0 2-1.3 3.6-3.3 3.6S7.4 7.4 7.4 5.4l.03-.4C5.4 7.4 4 10.6 4 14a8 8 0 0 0 16 0c0-5.4-2.6-10.2-6.5-13.3ZM11.7 20c-1.8 0-3.2-1.4-3.2-3.1 0-1.6 1-2.8 2.8-3.1 1.8-.4 3.6-1.2 4.7-2.6.4 1.3.6 2.7.6 4.1 0 2.6-2.2 4.7-4.9 4.7Z"/></svg></span>' : ""}
      <img src="${c.icon}" alt="">
      <div><h2>${esc(c.title.toUpperCase())}</h2><p>${sub}</p></div>
    </a>`;
  return `<main class="wrap">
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
          <div class="price">${money(p.price)}</div>
          <a class="buy" href="${buyUrl(p.id)}">BUY NOW</a>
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

function page(key) {
  const isVote = key === "vote";
  document.body.innerHTML = header(isVote ? "vote" : "store") + (isVote ? vote() : key ? category(key) : home()) + footer();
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
