BLOCKCHAMP STORE WEBSITE - HOW TO PUT IT ONLINE (free, GitHub Pages)
====================================================================

1. On GitHub make a NEW repository called:  blockchamp.github.io
   (use your GitHub username instead of "blockchamp" if that's not your username,
    e.g. bramios2.github.io)  -> set it to Public.
2. Upload ALL files from this zip (index.html, ranks.html, upgrades.html, gems.html,
   keys.html, vote.html, store.js, style.css and the img folder).
3. Repository > Settings > Pages > Source: "Deploy from a branch", branch "main", folder "/ (root)". Save.
4. After 1-2 minutes your store is live at https://YOURNAME.github.io

CHANGE STUFF: everything is in store.js at the top
 - Discord link + invite code, vote sites, server IP
 - package names, prices, perks
 (if you change a price on Tebex, change it in store.js too)

SHOPPING CART (needed before anyone can buy):
 1. Tebex > Integrations > API Keys  (https://creator.tebex.io/developers/api-keys)
 2. Copy the PUBLIC token. NEVER put the private key in the website.
 3. In store.js, replace PASTE-PUBLIC-TOKEN-HERE with it.
Your Tebex store must also be open (finish "Continue setup" in Tebex).

DOMAIN LATER: Settings > Pages > Custom domain.
