# NoStudio3D

**Free 3D AI-Built Games. Zero Studios. Zero Publishers.**

NoStudio3D is a hand-curated, 100% static catalog of free-to-browse 3D games and clearly labeled source/build projects created with AI tooling. It uses vanilla HTML5, CSS3 Grid/Flexbox, and vanilla JavaScript. There is no database, backend, GitHub API runtime call, GitHub Actions workflow, cron job, Node/React/Next build step, or package installation required to deploy the site.

Curated by **AndrexTheDev (Green-Grid Studios)**. Contact: [hippie.highho@gmail.com](mailto:hippie.highho@gmail.com).

## What is included

- `index.html` — searchable, filterable catalog with game cards and accessible detail modals.
- `disclaimer.html`, `terms.html`, `privacy.html` — standalone legal pages plus matching modal summaries on the catalog page.
- `css/style.css` — black/white/graphite responsive design system matched to the lightning-and-stone logo.
- `js/app.js` — local JSON loading, live search, AND-based facets, sorting, URL state, cards, hover previews, carousel, local ratings, deterministic weekly spotlight, clipboard actions, EN/DE localization (`nostudio3d:lang:v1`), and JSON-LD injection.
- `data/games.json` — the single source of truth for catalog entries and screenshot provenance.
- `assets/screenshots/<game-id>/1.webp`, `2.webp`, `3.webp` — local WebP screenshots with captions and source/kind metadata in the JSON; upstream sources and license notices are recorded in `assets/screenshots/ATTRIBUTION.md`.
- `assets/logo.webp`, `assets/favicon.png` and `assets/og-cover.jpg` — the operator-supplied NoStudio3D lightning logo, used in the header, footer, favicon and social preview on every page. Old SVG/PNG logo variants were removed.
- `robots.txt` and `sitemap.xml` — crawler and sitemap templates.
- `CURATION.md` — the audit log for the strict 16+/realistic/free re-focus, including removed entries and the AI-mod research.
- This README — the manual update and deployment guide.

Seventy-six local WebP images are currently bundled across the catalog (at most 960 px wide, quality 72; about 4 MB for the whole `assets/` tree). Repository images and local browser captures are labeled separately; menus, maps, scene previews, comparison sheets, and charts are not presented as gameplay. Upstream sources and license/credit notices are recorded in `assets/screenshots/ATTRIBUTION.md`; entries without bundled images use the built-in SVG fallback.

The catalog currently contains **47 entries**: only free, realistic-looking 3D games/demos with editorial **16+ / 18+** guidance are listed — military shooters, tank combat, deep-sea and mech combat, horror, two real-city open worlds (Bogotown, Málaga Z), a one-life flooded-subway raid and first-person physics sword duels, hijackable-mech third-person combat, a MiniMax-built bodycam tactical FPS, a ray-traced Rust bodycam FPS, a Codex-built coastal FPS with a night infected mode, a Cycles-baked tollbooth inspection horror, a time-stop arena FPS a flooded-office bodycam horror short, a path-traced rail-yard raid shooter, a tidal cannery zombie survival, a one-button elevator impostor horror, a foundry fighting game a UE5 co-op robot shooter, a ranch survival horror where the creature cannot be killed, a Cycles-baked billiards roguelike, a UE5 shrine fighter, a first-person night-cab horror (Owlhoot), a photoreal forklift warehouse shift simulator, a volcanic-valley research-crawler vehicle simulation, a Grok-5-and-Claude-built mech duel at a burning crossroads (Mech Uprising), a Godot-built first-person dungeon crawler that rebuilds Eye of the Beholder in real 3D (EOB3dGodot), a code-only ray-traced Blood-engine dungeon shooter (Blood Dungeon 3D), a bodycam zombie shooter holding platforms in an abandoned Paris métro station (Dernier Arrêt), a rainy bunker survival-horror story in 13 steps (Kilometer 9), a Three.js 5v5 bomb-defusal shooter against bots (Sandridge FPS), a slow indoor-clearing tactical shooter where you never see the whole room (Dead Angle), a flashlight zombie district hold (Last Light District), a bodycam drone-clearing shooter (Operation Blackout), a grapple-hook AI FPS prototype (One More Shift), alien-post defense battles (Galactic Overrun), an Antarctic whiteout survival horror (WHITEOUT), and a lava-fortress boss shooter (Ashen Keep). Colorful kids games, voxel sandboxes, kart/party racers, family explorers and stylized titles were removed; see `CURATION.md` for the full audit (kept, removed with reasons, and screened-but-rejected candidates including the AI-mod research). Current status totals: 1 **Verified Playable** (Claude of Tanks), 4 **Source / Local Build** entries (Claude of Duty, BREACHCAM, COLDFRAME, Owlhoot) and 42 **Verify Build Link** entries. Age labels are editorial guidance derived from genre/content, not official PEGI/USK ratings. This entry count is realistic browser-FPS reality: there are simply very few AI-built browser games that look genuinely realistic, and the catalog would rather be small and honest than large and padded. Since Round 5 (2027-01-01) the licence filter is free-to-play — an official free build may be listed even without an open-source licence when provenance, visuals and free access are verified — and open-world RPGs are in scope; sources now include GitHub, itch.io/Spawn, Steam, YouTube coverage and the general web (see `CURATION.md` Round 5). Round 7 (2027-01-02) instead sources fresh primary material directly — GitHub repositories and commit histories, storefront and developer pages — with no AI-games aggregator lists (see `CURATION.md` Round 7). Round 8 (2027-01-02) continued the same primary-source sweep — GitHub repositories and commit histories directly, every bundled frame viewed before listing (see `CURATION.md` Round 8). Round 9 (2027-01-02) repeated the sweep on the freshest public repos — GitHub searches for repositories created in the last week plus owner listings, provenance via README statements and commit-history trailers, every frame viewed before listing (see `CURATION.md` Round 9). Round 10 (2027-01-02) swept all catalog categories again — eight fresh searches (repos created ≥2026-12-30) plus owner listings, 26 candidates probed in primary sources and every bundled frame viewed (see `CURATION.md` Round 10). Round 11 (2027-01-02) repeated the sweep on 309 fresh repos and added three more — and shipped the site overhaul: an EN/DE language switch (English default, German selectable, stored locally only; all UI chrome plus every tagline/notes/controls text localized via `*_de` fields in `data/games.json`), a pirate/hacker manifesto section under the hero, and a visual/mobile polish pass (see `CURATION.md` Round 11). Round 12 (2027-01-02) swept ten fresh searches (repos created ≥2027-01-02 plus Jan-1 variants) — 154 fresh after dedupe, 16 probed — and added one survivor built openly by two frontier agents together (Mech Uprising: “Grok 5 and Claude Opus 5.6 built this together”); every bundled frame viewed (see `CURATION.md` Round 12). Round 13 (2027-01-02) swept 108 fresh repos and probed 12 — zero survivors: the strongest candidates (IronTalon, a UE5 cockpit mech sim with Claude co-authored trailers) keep every screenshot behind Git-LFS pointers that cannot be fetched from here, so no honest frame exists yet (see `CURATION.md` Round 13). Round 14 (2027-01-02, toward the 50-game target) swept 32 searches plus owner listings — 454 fresh after dedupe against 1,290 seen — and probed 78 candidates in three waves; one survivor shipped its own frames (EOB3dGodot, Claude Opus 5.6 trailers verified in the commit history), while most provenance passes again turned out to be key art, pixel/title art, voxel, flat mobile frames, 2D boards or games with no bundled images at all (see `CURATION.md` Round 14). Round 15 widened the window to mid-December 2026 (22 searches plus owner sweeps → 614 fresh) and probed 32 more candidates — three survivors shipped proper frames (Blood Dungeon 3D, Dernier Arrêt, Kilometer 9), and the December pool proved far richer than the same-day pool (see `CURATION.md` Round 15). Round 16 probed 70 more December candidates and added two (Sandridge FPS, Dead Angle); most provenance passes again failed on frames or style (see `CURATION.md` Round 16). Round 17 widened to a November 2026 window plus January 2027 term variants (18 searches → 189 fresh) and probed 36 more candidates — five survivors shipped proper frames (Last Light District, Operation Blackout, One More Shift, Galactic Overrun, WHITEOUT), while the rest again failed on greybox, pixel, 2D or marketing-render frames, or bundled no usable image at all (see `CURATION.md` Round 17). A second Round 17 wave probed 37 more November/January candidates and added Ashen Keep — most passes again bundled no usable gameplay frame (2D, model renders, card art), so the earlier-version preview with its burned-in promo slogan was left unused.

Separately, the page now has an **AI Mods** section (rendered from the `AI_MODS` array in `js/app.js`): free mods that add AI NPC dialogue to existing commercial games (Mantella for Skyrim/Fallout 4, two Cyberpunk 2077 NPC/companion mods, a Baldur's Gate 3 roleplaying mod, and Just AI Villagers for Minecraft). The mod downloads are free; the base games are required and usually paid, optional cloud AI can cost money, and each card states requirements and license honestly.

## Six-step manual update workflow

Follow these six steps whenever you add, edit, or remove a game.

### 1. Edit `data/games.json`

Open the file in any text editor. Add a new object to the top-level array, or edit an existing object. Keep the top-level value an array; do not wrap it in another object.

Every entry must include these fields:

| Field | Required content |
| --- | --- |
| `id` | Unique, URL-safe catalog identifier, such as the existing `claude-of-tanks` identifier. |
| `title` | Public game title. |
| `tagline` | One-line description of the game. |
| `dimension` | Must be exactly `3D`; 2D-only entries are excluded by the site. |
| `genre` | One of the genre values offered by the filter bar. |
| `runtime` | `Browser Instant`, `Single-File HTML`, `Desktop Build`, or `Mobile/AR`. |
| `engine` | One of the engine values offered by the filter bar, including `Unreal Engine` when applicable. |
| `hardware` | `Low-Spec / iGPU`, `Mid-Range`, or `Heavy / GPU`. |
| `ai_model` | The AI model or development pipeline, with “not specified” used when the author does not disclose it. |
| `license` | The repository license or a clear free-to-play/license note. |
| `status` | `verified`, `repo-only`, or `verify-build`. |
| `added_date` | Catalog date in `YYYY-MM-DD` format. |
| `play_url` | Public playable/site URL, release/download link, or an empty string when no hosted build exists. Non-verified links are labeled as build/site links rather than PLAY. |
| `repo_url` | Public GitHub repository URL. |
| `controls` | Concise keyboard, mouse, touch, or VR controls. |
| `notes` | License, free-play, build, safety, and verification notes. |
| `screenshots` | Array of objects with `src`, `caption`, `source` (`repository`, `live` or `local capture`), `kind` (`gameplay`, `menu`, `scene`, `map`, `comparison`, `chart`, or `artwork`), optional `source_url` and `credit`; use an empty array for the illustrated fallback. |
| `age_rating` | Editorial guidance such as `16+` or `18+` (not an official PEGI/USK rating). Every current entry must have one — the catalog is 16+ only. |
| `cost` | `Free` for every listed game/demo; paid games or paid-only demos must not be added. |
| `tags` | Optional search terms used by live search. |

Status meanings: `verified` means the entry has an author-documented hosted play link (not an independent uptime or playability guarantee); `repo-only` means the entry is a source/local-build project without a hosted play URL; `verify-build` means the operator should verify the build, site, or download link before use. A release or homepage in `play_url` does not turn a non-verified entry into a direct PLAY action.

### Catalog history (superseded by the strict re-focus — see CURATION.md)

The earlier 11 additions are **Turbo Kart Rally**, **Turbo Kart Rush**, **CORO SOLTO: Treta Suprema**, **Long Wind**, **Grandma GTA**, **Neon Zenith**, **Nova Lancer**, **Vice Village**, **Civitas**, **IDF v Hamas**, and **Minicraft Browser**. The 17 further additions are **Backroad Rally**, **Pusula Arena**, **Bloodwake**, **Ramayan**, **Nori Adventure**, **Spirit Call**, **Inkline Town**, **Turbo Rumble**, **Halcyon**, **Sakura Fantasy**, **Utsuroi**, **Lantern River**, **Eko**, **Iron Tide Exclusion**, **Undertow**, **Tidebreak**, and **Windbell Isle**. Each entry records its engine, hardware tier, AI pipeline, license/asset qualifications, controls, build path, and honest status in `data/games.json`.

The four Astra Games entries are separate games, not one collection entry. Their GitHub release metadata was checked; the Windows ZIP and HTML downloads are labeled **Verify Build Link**, never hosted PLAY links. Ramayan has no bundled game images because its NOTICE restricts redistribution/reuse of original media. Aetherfall/Valdoria was not added because its README says its screenshots describe a beta whose code is not in the repository.

Screened but not added: Director's Cut: Prop Impossible (no packaged build or release is present in the repository), ThreeJS Agent Skill Demo Forest Census (no license and a very small 20-second prototype), Hellcat Drive (no license and insufficient independent AI-provenance evidence), and Godot/Unreal prototypes that are WIP, demo/backend-dependent, or lack a usable build. Skill lists, asset packs, engine-only repositories, and curation repositories were excluded as non-game entries.

Research checked GitHub repository metadata, READMEs, license files, repository trees, releases, and GitHub Pages configuration where available. External play URLs were not independently live-tested because outbound browser/network checks could not complete in this sandbox; author-documented links are therefore described as such, not as uptime guarantees. Donation addresses are operator-supplied configuration and are not independently verified on-chain.

Use the existing entries as complete examples. Do not add 2D-only games, prompt lists, asset packs, or non-playable stubs. If there is no hosted play URL, leave `play_url` empty or use a clearly labeled site/release link with a non-verified status. Unreal Engine projects normally need this treatment because they require a desktop/editor build.

### 2. Add local screenshots

Create a folder named after the entry's `id` and add up to three WebP images:

```text
assets/screenshots/<game-id>/1.webp
assets/screenshots/<game-id>/2.webp
assets/screenshots/<game-id>/3.webp
```

Add matching `src`, `caption`, `source`, `kind`, and credit metadata to the entry's `screenshots` array. The card uses the first image and the detail modal uses the carousel. Images should be 16:9 where possible and should have descriptive captions. Only use images you have the right to redistribute; if no reuse license is established, use the illustrated fallback instead of bundling upstream artwork. Record upstream sources and license notices in `assets/screenshots/ATTRIBUTION.md` when reusing repository artwork.

If an image is absent, unavailable, or fails to load, the site automatically keeps a deterministic high-contrast SVG illustration behind it and removes the failed image element. An entry with an empty `screenshots` array uses the same illustrated fallback directly, without requesting a missing file. Cards and galleries therefore never show a broken-image icon. No screenshot upload is required for an entry to render.

Cards with multiple images cycle through them on hover/focus; the detail modal retains the accessible previous/next carousel. Every image carries a source badge (`Repository` or `Local live capture`) and non-gameplay material is labeled as a menu, scene, map, comparison, chart, or artwork. Local captures document what was observed in the cloned source; they do not verify the external hosted build. Do not hotlink remote images or caption maps/menus/artwork/charts as gameplay.

### 3. Local ratings and weekly spotlight

The detail modal and weekly card include a 1–5 star **Your rating** control. Ratings are stored only in the current browser under `localStorage` key `nostudio3d:ratings:v1`; there is no account, backend, aggregate score, or rating in JSON-LD. The Clear button removes the current game's rating. If storage is unavailable, the catalog remains usable but persistence may be limited to the page session. The privacy policy describes this behavior.

The weekly spotlight is selected deterministically from verified 3D entries with a play link, using the UTC Monday week key and a stable hash of the catalog IDs. It does not use a random value on every render and does not require a cron job or backend. The week range is shown in the card; the selection can change when the week or catalog changes. The pure helpers `getWeekStart`, `getWeekKey`, and `getWeeklyGame` are exposed for smoke tests.

### 4. Configure deployment-specific values

Replace `YOUR-DOMAIN` in `index.html`, the three legal HTML files, `robots.txt`, and `sitemap.xml` with your public Cloudflare Pages or custom domain. Update the canonical, Open Graph, Twitter, JSON-LD, and sitemap URLs together so search engines receive consistent absolute URLs.

The donation dialog supports BTC, SOL, and ETH copy buttons through `SITE.donation` in `js/app.js`. The operator-supplied addresses are configured there; always verify them on the deployed domain before sending funds. Do not commit replacement addresses or other credentials to a public repository.

Ad slots are empty by default and remain hidden until you insert real markup at `<!-- AD_SLOT_HEADER -->` and `<!-- AD_SLOT_MID_GRID -->` in `index.html`. The mid-grid slot is moved after the sixth visible card when at least eight cards are shown.

### 5. Check the site locally

From the repository root, run a static file server (this is only for local inspection, not a build step):

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/` in a modern browser. Test search, every facet, Reset, the `/` keyboard shortcut, a game modal, previous/next screenshot controls, hover image cycling, source labels, the repo copy button, and a missing screenshot fallback. Rate a game from 1–5, reload to confirm that it remains local to that browser, then use Clear. Confirm that the weekly spotlight has a stable game and week range. Check `index.html#game=claude-of-tanks` for a shareable game view and use the filter query parameters shown in the address bar for shareable filtered views.

Run the zero-dependency data and syntax checks:

```sh
python3 -m json.tool data/games.json >/dev/null
node --check js/app.js
```

If `jq` is installed, `jq empty data/games.json` is an equivalent JSON check. The browser exposes the pure filtering helpers as `globalThis.NoStudio3D` for smoke tests; this is a diagnostic aid, not a runtime dependency.

### 6. Upload to Cloudflare Pages

Cloudflare Pages can serve this folder directly with drag-and-drop; no framework build is needed.

1. In the Cloudflare dashboard, open **Workers & Pages → Create application → Pages** and choose the direct-upload/drag-and-drop option.
2. Drag the **contents of the NoStudio3D repository root** into the upload area. The uploaded folder must contain `index.html`, `css/`, `js/`, `data/`, and `assets/` at its top level.
3. Leave the build command empty and use the repository root (or `/`) as the output directory. Do not run `npm install`, `npm run build`, or any framework command.
4. Deploy and open the generated `*.pages.dev` URL. Confirm that `data/games.json`, CSS, JavaScript, the favicon, and the social cover return successfully.
5. Optionally add a custom domain in Cloudflare Pages, then update the domain values from step 3 and redeploy the static files.

After deployment, check `robots.txt`, `sitemap.xml`, the legal pages, and a game hash URL. Cloudflare may assign caching headers automatically; no server configuration is required for the catalog itself.

## Catalog behavior

- **Strict 3D scope:** both the data loader and the pure filter helper reject entries whose `dimension` is not `3D`.
- **Live search:** searches title, tagline, engine, AI model/pipeline, genre, hardware, and tags. Multiple words are ANDed.
- **Facets:** genre, runtime, engine, hardware, and AI pipeline are combined with AND logic. Reset clears every facet, search, and custom sort.
- **Sorting:** Newest, A–Z, Engine, and Hardware-Friendly.
- **Shareable state:** filters use query parameters such as `?q=tanks&engine=Three.js&sort=az`; a game modal uses `#game=<id>`.
- **Local ratings:** optional 1–5 star values remain in browser `localStorage`; they are never uploaded or used as public aggregate ratings.
- **Weekly spotlight:** a stable UTC-week selection from the local catalog, with no backend or runtime API.
- **Mixed imagery:** repository and local live captures are distinguished from menus, maps, scene previews, comparison sheets, charts, and illustrations.
- **Keyboard access:** `/` focuses search, Escape closes a modal, Tab is trapped inside an open modal, and Left/Right arrows navigate the game carousel.
- **Ad slots:** `<!-- AD_SLOT_HEADER -->` and `<!-- AD_SLOT_MID_GRID -->` are intentional insertion points, not placeholder application code.
- **SEO:** every HTML page has a unique title, description, canonical URL, robots directive, Open Graph/Twitter tags, and JSON-LD. The catalog additionally injects an `ItemList` containing `VideoGame` entities from the local JSON.

## Legal and content notes

The catalog links to third-party content and does not guarantee external uptime, performance, safety, or AI copyright/licensing accuracy. Read `disclaimer.html`, `terms.html`, and `privacy.html` before deploying. DMCA and removal requests go to [hippie.highho@gmail.com](mailto:hippie.highho@gmail.com).

NoStudio3D itself has no mandatory accounts, no KYC, and no required cookies. Standard hosting logs and any operator-installed advertising cookies are disclosed in the privacy page.

## Project structure

```text
NoStudio3D/
├── index.html
├── disclaimer.html
├── terms.html
├── privacy.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── data/
│   └── games.json
├── assets/
│   ├── logo.webp
│   ├── favicon.png
│   └── og-cover.jpg
│   └── screenshots/
│       └── ATTRIBUTION.md
├── robots.txt
├── sitemap.xml
└── README.md
```
