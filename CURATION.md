# Curation & Research Log — Strict Re-Focus (2027-01-01)

This log documents the systematic re-check of the whole catalog against the
operator's new criteria, the additional candidate research, and the AI-mods
research. It is the audit trail behind the current `data/games.json`.

## Criteria (all must hold)

1. **Realistic look** — judged from genuine gameplay imagery (repository
   screenshots or local captures). Menus, maps, key art and comparison
   sheets never count as gameplay evidence.
2. **Free game or demo** — a hosted play link, a free download, or a free
   local build from source. Paid games and paid-only demos are excluded.
3. **16+ guidance** — mature genres (shooters, war, horror, military
   vehicles). Age labels are editorial guidance from genre/content, not
   official PEGI/USK ratings. No colorful kids/family/party titles.
4. **AI-built provenance** — the project documents AI-tool involvement
   (the site's founding premise).
5. **Honest metadata** — license/imagery may only be bundled with a
   redistributable source; hosted-play claims are labeled
   `verified` / `repo-only` / `verify-build` exactly as before.

## Image compression

Before: 60 screenshot WebPs (1280×720, up to ~190 KB each) plus legacy
logo files — `assets/` ≈ 5.1 MB. After: 13 screenshots, max 960 px wide,
WebP quality 72 (method 6), ≈ 542 KB total; `assets/` ≈ 0.62 MB.
The operator-supplied logo is bundled as `logo.webp` (512 px, ~7 KB),
`favicon.png` (128 px, ~12 KB) and `og-cover.jpg` (~33 KB); the old
`favicon.svg` / `og-cover.png` / `og-cover.svg` were deleted. The
untracked `image-search/` research dumps (2.1 MB) were also removed.

## Kept (8)

| ID | Why it passes | Age | Status | Bundled images |
| --- | --- | --- | --- | --- |
| `claude-of-duty` | Military browser FPS, procedural PBR street map from a local capture | 16+ | repo-only (MIT, local build) | 1 local capture |
| `claude-of-tanks` | Tank combat with plate-level armor; field/desert battle shots | 16+ | verified | 3 repository |
| `mimesis-clone` | First-person co-op horror (impostor entity), Unity, MIT free Windows build | 18+ | verify-build | 0 (repo has no usable shots → SVG fallback) |
| `idf-v-hamas` | Urban war FPS, Babylon.js, MIT/CC assets, free ZIP release | 18+ | verify-build | 2 repository |
| `iron-tide-exclusion` | First-person deep-sea shooter (Unity), CC BY assets | 16+ | verify-build (Windows ZIP) | 2 repository |
| `undertow` | Unreal mech-vs-kaiju combat, CC BY assets | 16+ | verify-build (Windows ZIP) | 2 repository |
| `riposte-frontline` | **New.** Claude-Code browser tactical FPS, MIT source snapshot (v5.6.0); locally built and captured for this catalog. Key art excluded per its NOTICE | 16+ | verify-build | 1 local capture |
| `operation-ironhold` | **New.** Single-file AI-agent FPS (5 recorded prompts), MIT; container-yard gameplay incl. scope view | 16+ | verify-build | 2 repository |

Status honesty: non-GitHub hosts are unreachable from the research
sandbox, so author-documented hosted links (Riposte, Ironhold) are
labeled `verify-build`, not `verified`. Local builds of Riposte (and
repo screenshots of Ironhold) were inspected directly.

## Removed from the previous 48 (42) — grouped reasons

**Family / kids / party (colorful, younger audience):**
`carpet-games` (explicitly family-friendly AR), `nori-adventure`
(family-friendly), `turbo-kart-rally`, `turbo-kart-rush`,
`turbo-rumble` (party racer), `pocket-paddock`, `pulsefall` (rhythm
defense), `grandma-gta` (comedy sandbox, goose wrangling),
`ramayan-game` (family myth adventure; media redistribution restricted).

**Voxel / blocky sandbox looks:**
`aicraft`, `blocks-beyond-the-stars`, `minicraft-browser`,
`apna-city` (blocky characters confirmed in a local gameplay capture),
`dig-and-discover-3d`, `worldbuild-bench` (model-comparison benchmark,
not a game), `civitas` (low-poly city builder).

**Stylized / not realistic-looking:**
`grid-wars` (neon TRON strategy), `neon-tide` (neon GTA-like, no
license, visuals unverified), `neon-zenith` (neon cyberpunk),
`nova-lancer` (arcade rail shooter), `long-wind` (painterly wuxia),
`spirit-call` (cute top-down), `inkline-town` (ink-drawn sim),
`eko` (grey prototype arena), `backroad-rally` (top-down diorama
rally — good game, wrong look), `pusula-arena` (cartoon pirate
fighter), `bloodwake` (RTS-view kaiju fantasy), `tidebreak` (scenic
but arcade jet time-trial without mature content),
`halcyon`, `sakura-fantasy`, `utsuroi`, `lantern-river`,
`windbell-isle` (peaceful painterly exploration for younger audiences).

**Retro / low-poly look or family simulation:**
`monkrot-vr` (PS1-style prototype), `rwolf` (retro remake look),
`splitter` (arcade wave survivor), `supermarket-simulator` (low-poly
family shop sim), `vice-village` (low-poly sunset driving),
`alpine-rush` (claims realism, but no license and no verifiable
bundled visuals; family sport).

**Quality / verifiability:**
`coro-solto` (FPS, but its screenshots show an unfinished grid QA
arena), `sitting-up` (horror; research captures never got past the
GPU warning screen, visuals unverified, no license),
`aigame-ue5` (no license, no verifiable visuals/build in catalog data).

Removed entries can return later only if they meet all five criteria
(e.g. a future realistic remaster/demo with redistributable captures).

## New candidates screened but not added

- **Save Your Brothers FPS** (`sumuhridoy2002/save-your-brothers-fps`) —
  tactical Three.js FPS with GitHub Pages build, but **no license file**
  and procedural-rig visuals could not be verified as realistic.
- **Modern Claudefare** (`jasonkneen/open-claudefare`) — free browser
  tactical FPS, but **no license** and a 105 MB repository.
- **CODMUSE** (`simbaxpanther/CodMuse`) — no license, tiny prototype.
- **`fps-shooter`** (`rezaKeshtkarzadeh`) — no license, README itself
  marks it Phase-4 work-in-progress.
- **Super Soldier Battle** — free browser FPS, but a closed
  commercial free-to-play service (sign-in, AWS backend), not an
  AI-built open project; low-poly look.
- **OnAllFronts** (UE5 MilSim) — project went closed-source; the public
  repo needs paid marketplace assets and ships no ready free build.
- **OmarAlesharie/FPSDemo** (UE5 multiplayer demo on itch.io) — a
  greybox template-style demo; does not meet "extremely realistic".
- Photoreal itch.io horror demos such as **Call of the Fire** and the
  **Thing PT** demo were excluded because they are not AI-built; the
  catalog keeps its AI-built premise.

## AI mods for existing games — included (6)

Rule: the **mod download is free**; the base game is required (usually
paid); optional cloud AI may cost money; licenses vary. Sources were
the projects' public pages/docs (GitHub, Nexus Mods, Modrinth).

| Mod | Base game | AI function | Cost / license notes |
| --- | --- | --- | --- |
| Mantella | Skyrim SE/AE/VR | Voice/text NPC conversation, LLM memory + actions, TTS voices | Free & open source (AGPL-3.0); local LLM or paid/free cloud APIs |
| Mantella | Fallout 4 (+VR) | Same pipeline, F4SE build | Free & open source (AGPL-3.0); separate NG/VR requirements |
| AI NPC (Nexus 37732) | Cyberpunk 2077 | Every NPC talks back in generated voices; redscript API | Free download incl. free tier; proprietary mod license |
| AI Companions LLM (Nexus 35436) | Cyberpunk 2077 | Talkable companions, calls, lip-sync/faces, memory | Free download; local or free-tier cloud (Convai/Mistral) |
| BG3 AI Open-Ended Roleplaying (Nexus 18744) | Baldur's Gate 3 | Open-ended text roleplay + event memories via Godot app/OpenRouter | Free download; OpenRouter model costs may apply |
| Just AI Villagers (Modrinth) | Minecraft (Fabric) | Local Ollama villager personalities/memory, German-capable | Free download; fully local AI, no API costs |

Screened out: **Sentient Streets** (GTA V) — unavailable after a
Take-Two DMCA takedown; **Player2 AI NPC** (Minecraft) — free to use
but advertises paid platform features, confusing for a "free" list;
**Smart Villagers AI** — viable, but overlaps Just AI Villagers and
defaults to pay-as-you-go providers; **Mantella Remake** (Skyrim) —
experimental successor, original Mantella has the clearer documented
SE/AE/VR + Fallout 4 support; **ULANA** (BG3) — explicitly
experimental, chosen mod has fuller documentation.

## Verification performed for this re-focus

- Local builds captured in Chromium: Claude of Duty (gameplay),
  Riposte Frontline (full solo-bot flow to deployed spawn view).
- Repository imagery inspected for every kept entry; key art/menus
  are never captioned as gameplay.
- GitHub API metadata (license, size, release assets) re-checked for
  the kept/new entries; licenses quoted on each card from the JSON.
- After the changes: `node --check js/app.js`, JSON validation,
  screenshot-reference audit, and Chromium smoke tests (cards, weekly
  pick, modals, mods section, no broken images, no console errors).

## Round 2 — Open-world research (2027-01-01)

Systematic search for more AI-built, realistic, free open worlds
(GitHub search across 93 repositories, plus the NeonGameWall
Opus-5.6 curator list). Same funnel as round 1: AI-built evidence +
genuine gameplay imagery inspected + free + license permits featuring
+ honest 16+ fit. The catalog operator confirmed the strict 16+ line
for this round: peaceful sandboxes stay out even when they look good.

**Added:** **Bogotown** (MIT) — real Bogotá from OpenStreetMap/open
data; walk/drive/TransMilenio/fly, errands and jobs, police and
on-foot combat options, multiplayer. NeonGameWall reports updates
co-signed by Claude Opus 5.6; the repo ships AGENTS.md/CLAUDE.md
agent guides. The repository `dist/` build was cloned, served and run
locally (spawn on Calle 93A, Parque de la 93); the bundled screenshot
is that local capture. Hosted bogo.town could not be reached from the
research sandbox, so the entry is **Verify Build Link**.

**Screened out in round 2:**

- **Ocean Drive** (`StarKnightt/ocean-drive`, MIT, Cursor AI agents +
  PROMPT.md) — strongest open-world visuals found (Miami Beach Art
  Deco at sunrise; local Vite build run and rendered in Chromium;
  repo `media/` shots inspected). Excluded only by the strict 16+
  decision: the game is explicitly weapon-free ("no weapons, no
  fighting"), i.e. family-friendly exploration. First candidate to
  revisit if the age line is ever relaxed (e.g. separate section).
- **Island** (`StarKnightt/island`, MIT, Cursor builder/critic
  agents) — realistic WebGPU island, but no usable gameplay image:
  repo ships only cinematic title cards, and the world (14-step
  procedural load) crashes headless SwiftShader before gameplay,
  including the `?test=1` screenshot mode.
- **Emerald Bayou** (`Vheissu/emerald-bayou`, MIT) — Florida swamp
  airboat jobs; decent screenshots, but AI evidence is limited to
  image-generation prompts for textures (`assets/environment/prompts.md`);
  no coding-agent provenance in README/commits. Also peaceful.
- **Sofia City** (Alex Antonov, `sofiacity.pages.dev`) — GTA-style
  Sofia with trams; visually strong and menu-credited to Raycast
  Agents + Opus 5.6, but no public repository or license found.
- **Volta** (`jcllobet/volta`, MIT) — Barcelona open world; no
  AI-build provenance found (only agent deploy notes); imagery is
  key art/interiors, no decisive ground-level gameplay.
- **GTA-Times-Square** (`pattssun/GTA-Times-Square`) — wet-night NYC
  looks realistic, but `CREDITS.md` states the MIT licence does not
  cover the GTA VI campaign artwork or Port Authority title textures
  (rights reserved / Rockstar), and no AI-build evidence was found.
- **Leonida** (MIT, 757★), **Neon Mayhem**, **Dustfall**,
  **gta7-depix**, **Costa Vista** (`hongyunlim-itech/gta7`, local
  capture) — stylized low-poly/blocky on inspection.
- **Ironfall** (`ec01lu/ironfall`) — polished menu, but no license
  and the world start could not be reached headless (pointer lock);
  no gameplay evidence.
- **mini-open-world** (`vvanghelue`) — realistic Swiss terrain, but
  no license and weak AI provenance.

**Verification for round 2:** Bogotown `dist/` served locally and
played to the HUD (Calle 93A spawn captured); Ocean Drive built with
Vite and rendered locally (Collins Park spawn); Island attempted via
normal load and `?test=1` mode (SwiftShader/WebGPU crash documented
above); GTA7 Costa Vista and Ironfall run locally (visual/license
rejects). After integration: JSON/screenshot audit and Chromium
smoke test.

## Round 3 — Open-world sweep continues (2027-01-01)

Systematic pass over the remaining named candidates from the
Joystumble open-world ranking (32 games), the NeonGameWall open-world
guide (53 worlds) and the Opus-5.5/Fable-5.2 awesome lists. Same
funnel and same strict 16+ line as round 2. **No new entries added** —
every candidate failed at least one gate. The catalog remains at
9 entries; Bogotown stays the only open world.

**Strongest near-miss — Manhattan** (`Blendi`, source release via
fork `jasonk87/Manhattan`, MIT © Blendi for original code/art):
walkable real Manhattan (SoHo spawn verified locally with the
bundled `node server.cjs` server; photo-textured Greene Street
fronts, jobs/activities incl. taxi shift, drive/swing/fly/bike-share;
AI build creator-reported as GPT-6.3 Astra). Excluded only by the
age line: targeted code scans found no police/chase/combat systems
(the `arrest`/`pursuit` hits are dock-brake and pathfinding terms),
so it is a peaceful city sandbox like Ocean Drive. Together with
Ocean Drive it is the first candidate class to revisit if a separate
open-world section with honest lower guidance is ever opened.

**Correction to round 2:** **Volta** (`jcllobet/volta`, MIT) *is*
AI-built — NeonGameWall documents in-game credits naming AI agents
for the landmarks and GitHub changes co-authored by Claude Opus 5.6.
It stays excluded on content (bike/metro/pigeon exploration), not
provenance.

**Screened out in round 3:**

- **Kigali Drive** (`Gervaissano/KDP-Kigali-Drive-Project-`, MIT) —
  single-file Three.js r128 game with traffic/police per its meta
  description, but zero AI-build evidence (2 upload commits, no
  agent files/credits) and self-described "arcade style".
- **LAAS** (`Braffolk/fable5-world-demo`, MIT, 750★) — 4×4 km
  procedural WebGPU world built ~99% by Claude Fable 5 with a
  screenshot-driven QA loop. Excluded: pure exploration (no 16+
  content) and terrain textures are banded/streaky up close, i.e.
  an impressive tech demo rather than photorealistic.
- **Vackrooms** (`pablostanley/vackrooms`, MIT) — flat-shaded
  low-poly backrooms interiors; fails the realistic-visuals bar.
- **Arkenfall** (Leon Lin, Opus 5.5) — fantasy action OW; inspected
  gameplay imagery is stylized/painterly, and no public repo found.
- **Ride Tales** (Aurelien_Gz, Claude Code) — drive-anywhere-on-Earth
  with quests incl. police chases; hosted only
  (ridetales.lumaris.works), no repository/license found.
- **Ruhrside** (Felix Rieseberg, Claude Code + Opus 5.6) — Mülheim
  open world with driving/minigames; hosted only (ruhrside.com),
  no repo, and content is peaceful (no police/combat systems found
  in curator play notes).
- **Bike Around NYC** (Anmol Tukrel, 100+ Opus 5.6 agents) —
  Manhattan cycling; analysed as closed (no licence for the game
  code) and peaceful.
- **Bogotown-class hosted-only cities** — Teleoperator (SF police
  chases), Sete Colinas (Lisbon), City Limit (Austin), Barcelona
  Open City, The 6ix (Toronto), Taipei Rush, Meridian, Cape Town
  Explorer, Nocturne, Krabbendijke: no public repositories found in
  GitHub search, so no featuring license.
- **Salty Seas, Undead & Unemployed, Earth (Modded), Muterin
  Jakarta, Kudowa-Zdrój, Okayama Simulator, SF Racing** — no
  repositories found; hosted-only.
- **Harbor Heat** — curator-described "low-poly GTA-style"; fails
  visuals. **Liberty City Online, GTA III/Vice City/Hit & Run/NFSU2
  browser ports** — unofficial ports of commercial games, not
  AI-built.
- **Pelagos** (Fable 5.2 sailing, closed repo), **SKEIN** and
  **Serpent's Sun** (Spawn-hosted fantasy combat, no repo),
  **Coral City** (Perplexity Computer, no repo), **Shumer's New
  York** (`somethingbig.ai`, no repo in `mshumer` account),
  **Off Road Earth** (Digital Nature agency build, no AI claim) —
  excluded on provenance/license access.
- **Peaceful or stylized open worlds** — Ocean Drive class:
  Ride Around SF (MIT repo found), Fly Around SG (MIT), Jerusalem
  3D, Dartmouth in 3D, Stanford Simulator, UCSD, True Scale Earth,
  God Quad, Boris Bikes, Miami OH Simulator, Amsterdam Schaatsen,
  Gali Gali, Yatra: Kathmandu, Talewyn Harbor, Lagoon Tree Village,
  Relax Fishing, COO (comic-book Toronto), Orrow, Auranthe,
  Brushwild (pencil-drawn), Oakhaven, Veyrune, Ruinwood, Far Worlds,
  SheruBhaiLife, WALLROAM, SKROT, Threejs-Punk Drive (neon),
  VICE '86 (neon). Excluded by the strict 16+ line and/or visuals.
- **Saltline** (Felix Rieseberg FPS) noted for a future shooter
  round; not open world.

**Verification for round 3:** Manhattan source edition served
locally (`node server.cjs`) and captured on Greene Street, SoHo;
LAAS and Vackrooms imagery inspected via repository screenshots;
Arkenfall gameplay inspected via directory screenshots; Kigali Drive
repository history inspected (2 commits, no co-authors); GitHub
account/repository searches for every named candidate above. No
catalog files changed this round.

## Round 4 — Shooters sweep (2027-01-01)

Sources swept: NeonGameWall Shooter genre list read in full
(76 games); NGW Claude Opus 5.6 list checked through chunk 3;
VibeFin `awesome-opus-5.5-games` (270 rows; 58 shooter hits
keyword-parsed, 18 screenshots contact-sheeted and inspected).
Result: **no additions** — the catalog stays at 9 entries. Every
repo-backed candidate failed on licence or visuals; every
hosted-only candidate had no public repository to license.

- **Saltline — strongest visuals of the round; licence-unresolved.**
  Felix Rieseberg's container-port FPS (Claude Fable 5.2, one-shot
  prompts, claude.ai artifact; mirror screenshots inspected: rain
  port, detailed rifle/reload) has no creator repository — the
  `felixrieseberg` account lists none — and the mirrors
  (`realskyrin/fps3ademo-saltline`: only font OFLs + three.js MIT in
  `licenses/`; `Megasu/jimao-3a-game`: MIT declared by the mirror)
  do not establish the creator's permission. First revisit
  candidate if a creator repo with a licence appears.
- **Kayıtta** (`buraclaude/kayitta`) — Turkish bodycam SWAT game,
  Opus 5.6 co-authored commits, assets CC0/MIT per `LISANSLAR.md`,
  but no licence covers the game code (the MIT text covers the
  Rocketbox models only). Excluded until a code licence exists.
- **No-licence repos:** FOGLINE/OVERRUN (`alesha-pro/bench-portal`;
  FOGLINE's rain bodycam frame was the one promising VibeFin shot),
  FRONTLINE (`TESTYEE-09/Opus5.5Cod`), Neon Siege & Rooftop Sniper
  (`PromptEngineer48/claude-opus-5.5-games`), Neural Sight
  (`monstercameron/Neural-Sight`), DeepSea (`daforce1984/deepsea`),
  Transport Ship (`riba2534/claude-opus-5-5-demo`), CF Transport
  Ship (`xiiyioozzz/opus55-3d-games`). **Chokepoint**
  (`lgcarrier/chokepoint-game`) is all-rights-reserved.
- **No public repo found** (exact-title and creator GitHub searches
  empty/irrelevant): Thin Air, Half Breath, Fjord City (MrAndy —
  Tripo-image models + ElevenLabs voices would also need asset
  rights), Blackout District, BODY-CAM and BODY-CAM 2: BREACH
  (Tesana/Rubzem — no GitHub user found), Aftershock, BIONEURAL,
  Standing Rain, Dark Veil, Tidebreak 2040, Afterlight FPS,
  Aphelion Station, OG Snipes, BLACK RAIN: Requiem, Dead Signal:
  Tokyo Crossing, Ligne Morte, Quarantine, LAST LIGHT: MANHATTAN,
  Last Watch, MAYDAY, FOUNDRY SHIFT, Underground Warfare 2, Cold
  Bore, Corvin '56, Reykjavik Will Fall, Sanatorium, Special Ops:
  Insurgent, Theater of Operations (`rockyfellr` account holds no
  game repo), Bread and Bolts, Parallax, Ripped Apart, Hollow Wake,
  HARROW (`tokengremlin` account is empty), Alien Breach.
- **Ports/IP and duplicate class:** WebXash (Half-Life), Silent
  Space Marine (Doom), CS 1.6 Combat Skirmish, webduke, Iron Wolf,
  Three.js Descent, Q1K3, Halo CE browser port, Battlefield 1942,
  Nazi Zombies: Portable, Resident Evil Outbreak port, Claude of
  Duty: Vibe Slops II (Hijacked remake); Riposte: Frontline and
  Undertow duplicate existing catalog entries.
- **Visual/genre fails:** Nova Lancer (`tanuu5/nova-lancer`, MIT +
  Claude Opus 5.5, but a low-poly cartoon Star Fox-style rail
  shooter — repo hero image inspected), Voxel Frontline /
  BLOCKFRONT / Voxel Rush / Call of Naija (voxel), Transport Ship
  (blocky/bright), Last Beacon / OUT OF THE BOX / Hollowcore
  (top-down), Freeze Out (snowball fights), Chicken Chaos (rubber
  chickens), Cats vs. Dogs / DUSTUP (cartoon), Undead & Unemployed
  (low-poly), Breakline (paintball), INKWAVE (Splatoon-style), and
  the .io shooters (Shell Shockers, Kour.io, Venge.io, Deadshot.io,
  Kirka.io, Narrow One, xFPS).

**Verification for round 4:** VibeFin shooter screenshots
contact-sheeted and viewed (menus/title cards never treated as
gameplay); Saltline mirror screenshots and Nova Lancer repo
imagery viewed; licence files checked in every repo-backed
candidate clone/API record; exact-title and creator-account
GitHub searches for every hosted-only lead. No catalog files
changed this round.

## Round 5 — Open-world RPGs, new sources, free-to-play rule (2027-01-01)

Criteria change (user-directed, 2027-01-01): open-world RPGs are
added to scope; sources expand beyond GitHub/NeonGameWall to
YouTube, Steam and the general web (itch.io, Spawn, AIGamer,
vibegamer); the open-source licence requirement is replaced by a
**free-to-play** rule — an official build the creator publishes
for free (no purchase, no paid base game, no pirated assets/ROMs)
may be listed even without an OSS licence, while provenance and
visuals are still verified. Unchanged: realistic-looking 3D only;
editorial 16+/18+ only (combat, weapons or horror must be present;
peaceful exploration still excluded); evidenced AI-built
provenance; small and honest over padded. Round-4 licence
rejects were re-screened under the new rule. Result: **4 added**
(catalog now 13 entries, 19 WebPs).

**Added:**

- **Saltline** (FPS/Shooter) — Felix Rieseberg's one-shot Claude
  Fable 5.2 container-port FPS, free no-sign-in at the official
  Claude artifact. Round-4 licence block lifted by the new rule;
  visuals already verified against restoration-repo frames.
  Mirror build served locally (menu verified; headless gameplay
  capture timed out under software rendering, so the bundled
  frame is the restoration repo's reload shot).
- **Kayıtta** (FPS/Shooter) — Turkish body-cam SWAT game at its
  official Vercel build; assets CC0/MIT, code unlicensed (now
  acceptable). Clone served locally: Sanatorium spawn scene
  captured (headless pointer-lock play blocked); second image is
  the repo's official preview art, labeled as artwork.
- **Aftershock** (FPS/Shooter) — Matt Shumer's Spawn-hosted
  rocket-demolition FPS (GPT-6.3 Astra via Savi, creator-reported
  one-shot origin, heavily iterated; 593k plays in six days).
  Press frame viewed (BrowserGaming): detailed city, taxi and
  M7 launcher. Hosted build unreachable from the sandbox, so
  Verify Build Link.
- **FOGLINE** (FPS/Shooter) — bench-portal body-cam trench horde
  shooter (Claude Sonnet 5.5 per game.json; Three.js WebGL2,
  procedural everything, between-waves gunsmith). The round-4
  promising VibeFin frame is genuine gameplay; portal build at
  bench-portal.pages.dev/games/fogline/ unreachable from the
  sandbox (egress), so Verify Build Link.

**Screened but not added:**

- **World of ClaudeCraft** (MIT, official browser MMO with
  classes/quests/dungeons) — repo screenshot inspected:
  stylized low-poly WoW-like look → visuals fail.
- **Grand Theft Allston** (free official browser GTA parody,
  SMG attack, Boston from open data) — press screenshots viewed:
  flat-shaded low-poly cars, blob trees and characters → visuals
  fail. Live capture blocked by sandbox egress.
- **Grand Theft Tractor** (free official browser build; guns,
  sheriff star rating, 18+ venue per AIGamer) — press screenshot
  viewed: flat-shaded cartoon tractor/barn/police car → visuals
  fail.
- **Age of Dragon** (Mike Houser's Claude Fable 5.2/Opus 5.5 +
  Tripo 12×12 km open-world RPG) — no public playable build
  released yet (vibegamer/explainx, Nov 2026); video-only so far.
  First revisit candidate when a build ships.
- **Rune Hunters** (Condz, Claude Opus 5.6 browser RPG) — closed
  alpha with reviewed sign-ups; open beta tied to a paid Founder
  Pass; described as "3D pixel" style → access + visuals fail.
- **Yohon: Bound Souls** (free wuxia online RPG, Claude code) —
  HTML5-canvas side-scroller → 2D fail. **Soul** (Asmongold's
  Claude-built game) — 2D pixel open world → fail. **Aestra: The
  Last Wish** (Tesana pixel-art action RPG) → 2D/visuals fail.
- **Scandinavian Flick** (Claude Opus 5.6 rally game, free on
  itch.io) — driving/racing class; the peaceful-driving exclusion
  stands → out this round.
- **Steam sweep:** Where Winds Meet (free open-world action RPG
  with AI NPC chat — a NetEase studio game, not AI-built →
  provenance fail), AI Roguelite ($14.99 text RPG → paid/2D),
  Playworlds (text AI-GM RPG behind credit packs → not realistic
  3D), Aniimo (cute creature-catcher → family/visual fail),
  Danse Macabre (text RPG → 2D).
- **GTA 6 PC fan-mod landscape** (YouTube/press): XXII's UE5
  "GTA VI" clips have no public demo planned; TeaserPlay's UE5
  remake is a video-only concept (DSOGaming); browser
  "GTA 6 Demo" pages are unofficial toys shadowed by documented
  fake-installer malware; GTA: Carcer City is free but requires
  owning GTA: San Andreas → not free to play overall; C.L.T. is
  a paid top-down sandbox → out. Nothing was simultaneously
  free, standalone, AI-built and realistic.
- **Round-4 remainder re-screened:** FRONTLINE, Neon Siege,
  Rooftop Sniper, Neural Sight, DeepSea and CF Transport Ship
  stay out (menu/UI-only evidence, no verified gameplay frame);
  Transport Ship was already blocky; Chokepoint stays out
  (all-rights-reserved, no verified frame or reachable build).
- **AIGamer catalog chunks 0–1 scanned** (plus targeted detail
  pages): remaining realistic candidates are paid (Hamburger
  Hill, Slotbound full game, Blood of Rome, Basileia, C.L.T.) or
  belong to already-excluded classes (peaceful open worlds such
  as Orrow and Kudowa-Zdrój, pixel/2D roguelikes, mobile idle).

**Verification for round 5:** Saltline mirror and Kayıtta clone
served locally and run; restoration-repo and VibeFin frames
viewed; CWOC repo screenshot, Allston/Tractor/Aftershock press
frames viewed; bench-portal game.json and repo contents checked
via the GitHub API; Steam store pages, YouTube coverage and
AIGamer/vibegamer/explainx/DSOGaming reporting read for the
no-build, gated and GTA-mod cases. Hosted-only builds
(sebland.com, redneck.hertzmc.com, spawn.co, pages.dev) are not
reachable from the research sandbox (ERR_CONNECTION_CLOSED) and
are labeled Verify Build Link with press/repository frames.

## Round 6 — Completing the AIGamer catalog + Foundplay sweep (2027-01-01)

Sources: AIGamer catalog chunks 2–6 read (the catalog is now
scanned in full, chunks 0–6); Foundplay's "games made with
Claude" list; targeted AIGamer detail pages (Frozen Silent
Night, Reelbound, SwordArt, Invayyders, Sine Deis); gameplay
frames viewed via image search for every borderline candidate.
Age of Dragon re-checked: still no public playable build
(vibegamer, Nov 2026) — remains the top revisit candidate.
Result: **2 added** (catalog now 15 entries, 21 WebPs); a
Fighting genre option was added to the filter bar.

**Added:**

- **Dead Headway** (FPS/Shooter) — Gus Castillo's free one-life
  flooded-subway raid (Claude Fable 5.2 via maker account;
  Three.js). Press frames viewed: tiled Halvern Square platform,
  graffiti, the stalled 9 train and a detailed rifle view model
  pass the realistic bar; ballistics with drop/drag/ricochet,
  nine guns, no waves. Hosted build unreachable from the sandbox
  (egress), so Verify Build Link with a press frame.
- **SwordArt** (Fighting, 18+) — Dude Games' free first-person
  physics sword duels on PlayerTwo (Claude Code + Tripo/Meshy,
  design/physics hand-tuned). PlayerTwo still viewed: plate-arm
  knight opponent, shield/spear first-person view, canyon arena
  at sunset — genuinely realistic. No health bars; fighters can
  lose arms and keep bleeding, hence 18+. Needs a free PlayerTwo
  account (noted in the entry).

**Screened but not added (frames inspected):**

- **Frozen Silent Night** (Meshy browser FPS) — polished night
  street fight, but flat low-poly buildings and mannequin-like
  zombie corpses → stylized, visuals fail.
- **Reelbound** (UE5.9 browser action RPG) — moody UE square,
  but stylized anime-portrait UI and a cartoon squirrel
  sidekick; also a ~972 MB browser download → visuals/practical
  fail.
- **TAKE ZERO** (UE extraction shooter) — deliberate black-and-
  white halftone ink shader → stylized by design.
- **GREY FLIGHT** (UE5.8 jet/drone strike) — faceted low-poly
  jet over saturated cartoon terrain → visuals fail.
- **Serpent's Sun** (Spawn open-world RPG) — frame viewed:
  flat-shaded low-poly characters on the select screen →
  visuals fail.
- **Mist-Locked Gate** (Fable 5.2 browser action) — title and
  combat frames viewed: painterly top-down arena presentation →
  visuals fail.
- **Invayyders** (free XCOM layer + Doom-style missions) — the
  FPS missions are sprite-based (3D models baked to 2D sprite
  sheets, retro 1990s style) → 2D/retro fail.
- **Sine Deis: The Godless March** (UE5.9 boss survival, free
  on itch.io) — no verifiable gameplay frame located (image
  search returns the unrelated Sineus Arena Survivors); the
  build leans on Epic mannequins/Paragon stock animation. Not
  listed without visual verification; revisit if clear frames
  appear.
- **SKEIN** (Spawn micro-MMO) — image searches return only
  unrelated games (Havenhold, WoW, ModDB's Skein); no verifiable
  frame → out.
- **Rest of AIGamer chunks 2–6:** paid titles (Shelf-Made
  Tycoon, PSYCHOBYL, Zombies Aren't Real, Dungeon Stage, Deck
  Breaker, Gutter Scrap, Cell Hell, Sunday Fighter Pilot,
  Colony Battle Arena, Ironfields, Black Hole Simulator,
  Murciavania), pixel/2D/retro (Dead Trail, Hollowcore,
  VOIDLIGHT DEPTHS, Captive 3000, Pop Survivors PLUS, Thane's
  Quest typing shell, LEST Commodore 64), and excluded classes
  (racing incl. Saltfire's combat boats and PS1-style Outpost
  Racer, idle/sports/toy titles, text and UI-driven games such
  as Beyond the Dice, Questner, AI Dungeon and the live-chat
  Flirt Simulator).

**Verification for round 6:** gameplay frames viewed for Frozen
Silent Night, Reelbound, TAKE ZERO, GREY FLIGHT, Serpent's Sun,
Mist-Locked Gate, Dead Headway and SwordArt; AIGamer detail
pages read for provenance, price and controls; Foundplay maker
credits checked for Dead Headway. Hosted builds (vercel.app,
playertwo.plus) remain unreachable from the research sandbox
and are labeled Verify Build Link with press frames.

## Round 7 (2027-01-02) — fresh primary sources, no aggregators

Directive: expand systematically with much more games, but stop
searching "AI games" aggregator/list sites — content must be
fresh and sourced directly. Sources used this round: GitHub
repo/API search (recent FPS / bodycam / tactical / open-world
RPG repos created from mid-2026), direct repo clones and sparse
clones (README provenance, screenshots, commit trailers),
PlayerTwo storefront pages, the AI Parabellum developer blog
(vinish.dev), and the Epic AI MegaJam 2026 itch.io entries page
(2,768 entries; only the opening chunk was name-screened — no
jam title completed verification this round, so the jam remains
a deferred source, not a listing source).

**Added (3):**

- **AI Parabellum** (third-person mech shooter, browser) —
  developer credits Claude Code (Opus 5.5) with all game code
  (~2 days, none edited by hand); six missions plus Survival;
  heat/hijack mechanic; Sketchfab CC BY models + Poly Haven
  CC0. Free, no account. Press frame via vinish.dev passes the
  realistic bar → Verify Build Link. New *Third-Person Shooter*
  genre filter added.
- **BREACHCAM** (tactical bodycam FPS, browser) — built step by
  step with MiniMax-M4 (sponsored; 18-step workflow, prompts and
  session recordings in repo; Tripo models credited). Solo
  hostage campaign + TDM/co-op with AI bot backfill. Repo hero
  frame passes. Repo-only: the README online link is a temporary
  Cloudflare quick tunnel; local run is Node 22.12+ (npm ci /
  build / start on :3001).
- **COLDFRAME** (bodycam FPS, desktop) — from-scratch Rust
  ray-traced engine (Metal on Apple Silicon, CUDA on
  Windows/Linux), three maps, seven modes; README states most
  code was written with the help of AI; MIT + attribution.
  Repo Hollow Farm frame is photoreal path-traced → Repo-only
  (build yourself; no hosted build), labeled scene preview.

**Screened and rejected/deferred after viewing frames or
evidence checks:**

- **Nightfall: Dead City** — local menu backdrop is flat
  low-poly buildings/trees; no AI-build claim found in repo.
- **Highground** — bright procedural low-poly arena (repo
  screenshots); hobby project, no AI claim.
- **Fatal Contact** — Claude Code + MIT, but repo firefight
  frame is a flat pastel blockout arena → visual fail.
- **Starward** — ComfyUI/Claude-skill model pipeline claimed,
  but space/titan/combat frames are faceted low-poly/stylized.
- **FIDAA** — Claude co-author trailers present, but combat
  frame is flat-shaded low-poly desert; medina frame is a
  camera-inside-geometry capture → visual fail.
- **FaceOff** — Claude/Codex co-author trailers + MIT, but
  both docs screenshots are 95% loading screens; a local
  tutorial capture shows an unfinished white pistol on a box
  obstacle course → visual fail (real-match frame never
  verified).
- **FRAG** — neon wireframe/debug arena press shots → not
  realistic. **BLACKSITE:XERO** — AI-model credits listed, but
  gameplay frame is a flat dark target range → visual fail.
- **Greytrace** — Claude Opus trailers + hosted prototype,
  but only sterile menu-backdrop range renders were viewable
  (no gameplay frame; 780 MB repo, hosted build unreachable
  from sandbox) → deferred, not listed on menu art.
- **RIFT RUSH** — Codex + Three.js explicit, but the repo
  "gameplay.jpg" is character select, and local match loading
  crashes the SwiftShader renderer before any gameplay frame
  (menu only, twice) → deferred pending a real gameplay frame.
- **MERIDIAN** — textured container-terminal frame is
  borderline-realistic, but zero AI evidence (README and 100
  commit trailers checked) → out on provenance.
- **BODYCAM: BLACKOUT / Hardpoint Zero / NEO:ZERO / Dragon
  Legend / Verdant Horizon** — no verifiable AI-build evidence
  (Verdant is also a peaceful farming RPG); NEO:ZERO is anime
  hero-shooter styling. Out.
- **PlayerTwo aged/styled out:** Elderwake (Everyone),
  Contrail/Dawn Patrol (13+), XMAS GLITCH (13+), BloodRoot
  (lo-fi PS1-style horror, no AI credit). Starfall: Broken
  Orbit slug not traced this round → deferred.

**Verification for round 7:** frames viewed for AI Parabellum,
BREACHCAM, COLDFRAME, Nightfall (local), Highground, Fatal
Contact, Starward (3), FIDAA (2), FaceOff (docs + local
tutorial), FRAG, BLACKSITE:XERO, Greytrace menu heroes and
RIFT RUSH menu; AI provenance read in primary sources
(developer blog, README/workflow docs, commit trailers).
Hosted builds remain unreachable from the research sandbox and
are labeled Verify Build Link or repo-only, never as played.


## Round 8 (2027-01-02) — systematic primary-source sweep continues

Same rules as Round 7: no AI-games aggregator lists. Discovery via
GitHub API repository search (created ≥2026-06-01, plus fresh
fps/horror/shooter waves sorted by updated), then primary-source
evidence only — README provenance statements, commit-history
authorship trailers (`Generated with Claude Code`,
`Claude-Session:`, agent trailers), sparse clones, and frames
viewed before any listing. Five entries added (23 total, 34 WebPs,
all repository frames ≤960 px q72, traced in ATTRIBUTION.md):

- **Breakwater** — README (EN/ZH) states it was built with Codex
  and Three.js. Three repository frames viewed: quarantine-station
  gate, oil-depot grenade blast, night infected mode — realistic.
  GitHub Pages build is author-documented → verify-build.
- **Málaga Z** — README: built through a long conversation with
  Claude, the author play-testing on a phone while the model wrote
  the code. ~2.4 × 1.4 km of real Málaga from OpenStreetMap data,
  drivable vehicles, 100–200-infected waves. Repository street and
  pergola frames viewed; a local clone was served during QA (title
  menu and intro rendered, software-rendering capture stopped
  before gameplay) → verify-build with repository frames. Fits the
  strict open-world policy via weapons/waves like Bogotown.
- **BOOTH 9** — Cycles-baked tollbooth inspection horror; commit
  history carries Claude Code trailers. Shutter-breach and
  plate-cam frames viewed — photoreal interiors.
- **Stillfall** — time-stop FPS; commits carry "Generated with
  Claude Code" trailers, Cycles-baked room lighting. Cover
  (frozen explosion) and docs/stillfall (held-time sniper) frames
  viewed — photoreal.
- **Rain Department** — bodycam horror short; Claude-Session commit
  trailers, Cycles light-probe grids. Cover frame viewed (author
  states it is a frame from the game).

**Screened and rejected this round (frames/builds viewed):**

- **Operation Perimeter** — Claude-built 5v5 defusal; local
  captures are flat blocky test-range geometry → visual fail.
- **Tianjie 5** — entire game credited to Claude Code, but the
  repository screenshot is chibi low-poly → visual fail.
- **Ashworth Station** — og-image is voxel zombies → visual fail.
- **Dead Signal** (bridge-mind) — Claude Opus 5.5 end-to-end,
  MIT, built locally OK; deployed street frames are a dark flat
  blockout city → visual fail.
- **Nightfall** (spacr23) — Claude Opus 5.5 trailer; repository
  monster frame is cartoon low-poly → visual fail.
- **Astra Floor** — GPT-6 Astra/Antigravity claim in README;
  local vinext build reached only the title menu over a flat grey
  arena → no gameplay evidence.
- **Corosolto** — Claude/Codex trailers; evidencias ADS board is a
  bright sterile test range → visual fail.
- **Warranty Void** (marginsystems) — Claude trailers and
  Cycles-baked claims, but the viewed frames are very dark
  comedy-horror (rubber-chicken gag weaponry) that do not carry a
  realistic listing → out.

**Deferred (unchanged rules — never judge from key art):**

- **Graveyard Shift** (ethanplusai/zombies) — Claude Fable trailer,
  local build OK, but capture stalls at effect-prep under software
  rendering and its Playwright harness needs a browser binary
  absent here (chromium-1254). Revisit with an executablePath
  override before any verdict.
- **RIFT RUSH** — still menu-only; the SwiftShader renderer dies
  before match gameplay (checked again Round 7/8).
- **Greytrace** — sterile-range heroes; no in-match frame yet.

**Verification for round 8:** all ten bundled frames viewed;
provenance read in READMEs and commit trailers; Málaga Z clone
served locally (menu/intro only — labeled honestly in the entry);
hosted builds remain unreachable from the research sandbox and are
labeled Verify Build Link, never as played.


## Round 9 (2027-01-02) — freshest repos first

Discovery: GitHub API searches for repositories created in the
last week (`fps three.js`, `shooter three.js`, `horror three.js`,
`zombie game`, all created ≥2026-12-25, sorted by updated; plus
`bodycam fps` created ≥2026-06-01) — 277 unique hits after
excluding catalog entries and already-screened repos — plus
owner listings (marginsystems ~200 repos fetched, lookme2012).
22 candidates probed in primary sources (README AI-provenance
lines + 15-commit trailer scan each); frames viewed for every
provenance pass. Five entries added (28 total, 42 WebPs):

- **Dead Siding** — README: "It was built by Claude, directed by
  one person who doesn't write code." Path-traced baked lighting,
  no engine/bundler, raid-and-extract loop. Rail-gate frame
  viewed: photoreal rain-soaked yard. Store frame is a menu and
  was not used.
- **Drowned Shift** (marginsystems) — README: built 'by AI
  agents'; commits carry 'Generated with Claude Code'. Cover
  frame (cannery shotgun horde) viewed. The tide/combo pictures
  are comparison sheets and were not used.
- **Floodline** (marginsystems) — Claude Code trailers;
  one-button elevator impostor horror. Cover and lobby-preview
  frames viewed, labeled kind `scene` (no HUD in frame).
- **Last Rites** (marginsystems/fighting-game) — Claude Code
  trailers; real-3D foundry fighting. Cover and fight frames
  viewed (fight.webp is an animated WebP — first frame bundled).
- **Demolisher Shooter** — UE5.9 bodycam co-op; README credits
  'Made by Wolfen325 + Claude'. Repository holds page + builds
  (Windows download), not the Unreal project → verify-build.
  Shot1/shot2 viewed, labeled kind `scene`.

**Rejected on visuals (provenance was fine):**

- **Sector 09** — Claude Opus 5.5 co-author trailer, but the
  README screenshot is a flat tan blockout street → visual fail.
- **Black Umbra** — 'Generated with Freebuff' trailers, but the
  repo frames are a main menu and an AI key-art hero with
  gibberish lettering; no gameplay frame → out.
- **Coastline** (marginsystems) — Claude trailers, but the og
  frame is flat pastel low-poly Malibu and the game is
  driving-first → out.

**Rejected on provenance (no AI-build evidence in README or
15-commit trailer scan):** Nacht Zero, Hyderabad Strike,
Nightwatch: Precinct 13, Campus Siege, Zerox Shooter (also no
README), REC Blackout, Mayday MS Aurelia, Bodycam WASM,
Dead Trail, Shutter 09, Grey-Zone, After the Fall, and
bodycam-blackout (confirms the Round 7 call).

**Deferred:** PostWorkCulture/Blackout — a GEMINI.md agent
reference and an `AI/Claude/Projects` path in it are strong
circumstantial evidence, but the repo ships no screenshots and
its CDN importmap cannot load in the sandbox; revisit with
frames. Vincenzo's Nightfall — repo contains only character/
weapon concept art, no screenshots; build not attempted.
Graveyard Shift, Rift Rush and Greytrace unchanged from
Round 8 (harness/renderer blockers; never judge from key art).

**Verification for round 9:** provenance read in README text
and commit bodies (trailer strings quoted in entries); all
eight bundled frames viewed; hosted builds remain unreachable
from the research sandbox and are labeled Verify Build Link.


## Round 10 (2027-01-02) — all categories, freshest repos again

Discovery: eight GitHub searches for repos created ≥2026-12-30
(fps three.js 39, horror game 296, shooter 803, open world 801,
third person shooter 16, rpg three.js 18, fighting game 271,
zombie survival 98; sorted by updated) — 465 unique, 391 fresh
after excluding catalog/seen/screened repos — plus owner
listings: marginsystems sorted by pushed (new names:
mech-uprising, felt-and-brass, wizard-game, whistleblower),
web3-ai-game (kilnheart, lanternhold-game) and Talito (no new
games). 26 candidates probed in primary sources (README lines +
15-commit trailer scan, bodies verified for trailer hits).
Three entries added (31 total, 48 WebPs):

- **Untitled Ranch Game** — 'Co-Authored-By: Claude Opus 5.6'
  on 14/15 recent commits. Day/night frames viewed: photoreal
  first-person ranch horror; the creature cannot be killed.
- **Felt & Brass** (marginsystems) — Claude Code trailers;
  Cycles-atlas billiards roguelike. Action-shot and cover
  frames viewed: photoreal parlor. First Simulation-genre entry.
- **Iron Legacy** — Claude Opus 5.6 co-author trailers; UE5
  fighter with a tested browser build. Kick/hero frames viewed.

**Rejected on visuals:** The Lost Storm (isometric stylized
ARPG), Loft Whoop (toy-like flat room despite Cycles claim),
Last Defense (flat pastel mobile look), Nullstorm (neon abstract
geometry), ZombiePanic (2D sprite remake on a rendered backdrop —
not a 3D game).

**Rejected on provenance (no AI-build evidence found):**
Blackout Zero, Steel Ops, Zombie Rush, Ludio Zombie Survival,
Global Insurgency, Resurrection of the Undead, The Last Descent,
Aether Isles, Deadzone FPS, Deadfall, BlackHorizon, Last Corner:
Bleed Out.

**Deferred:** Fear the Sea — strongest paper trail of the round
(README: 'AI-generated game', GPT-6.2 architecture table) and it
builds locally, but the repo's only image is a sky-comparison
sheet and the headless renderer dies on load twice (SwiftShader)
→ no verifiable frame yet. Kilnheart (web3-ai-game) — mech
frames viewed and decent, but code provenance unverified (only
xAI-generated portraits credited); same author's Dead Siding
claim does not transfer. OpenVal — Claude Opus 5.6 trailers but
zero repo images and a Windows-only build that cannot run here
(plus deliberate Valorant-clone IP risk). Diabwow — Claude
trailers, but an isometric Diablo/WoW-class fan clone → out.
Ironwake is a 30-second cinematic (its playable mode, Mech
Uprising, is an empty repo) → non-game, out. Bone China is a
1 KB stub. Lanternhold (snowbound neighbour town) not probed —
expected peaceful, would fail the strict open-world policy.

**Verification for round 10:** provenance quoted from README
text and verified commit bodies; all six bundled frames viewed;
hosted builds author-documented and labeled Verify Build Link.

## Round 11 (2027-01-02) — systematic sweep + site overhaul

Eight fresh GitHub searches (repos created ≥2027-01-01; racing/
simulation ≥2026-12-30) → 506 unique, 309 fresh after excluding the
catalog and the Round 9/10 searches. 14 candidates probed (README +
15-commit trailer scan, bodies verified); four strong hits cloned
and every bundled frame viewed before listing.

**Added (3):**

- Owlhoot (Aryanshaw/owlhoot) — README "Built with Claude" plus
  "Co-Authored-By: Claude Sonnet 5.6" trailers. First-person
  night-cab horror (~20 min, two endings), run locally via the
  bundled Python server; no hosted build → repo-only, 18+.
  Frames docs/shelter.jpg + docs/lanterns.jpg viewed (in-cab
  gameplay).
- Warehouse Simulator (marginsystems, MIT) — "Generated with
  Claude Code" trailers. Photoreal forklift/on-foot shift sim on
  Open Web Arcade → verify-build, 16+. Evidence frames
  (forklift/shift.jpg, shift.jpg) viewed.
- Caldera Run (marginsystems, MIT) — "Generated by Claude Code"
  trailers. Three.js/Rapier research-crawler vehicle sim
  (playcalderarun.com) → verify-build, 16+. Cover frame viewed
  (labeled scene).

**Deferred:** The Toll (darkstic/the-toll, Godot co-op horror,
"Co-Authored-By: Claude Opus 5.6" on nearly every commit) — all
docs/*.png are Git-LFS pointers and media.githubusercontent.com
is unreachable from the sandbox (curl 000), so no verifiable
gameplay frame could be obtained; revisit when a frame can be
sourced honestly. arena-shooter (kurtjr2650-gif) had one trailer
match and was not cloned this round.

**Rejected on provenance (no AI-build evidence in README or
commit trailers):** Rajis Uprising, BodyCamShooter,
Need For Velocity FZR 2000, Total Bridge ("Play directly via
GitHub Pages" false positive), Apex Velocity, Night1-99,
WantedWorld, Realistic Lane Racing Game, Multi-Engine Showcase.

**Site overhaul (same round, user-directed):** full structure and
visual audit; EN/DE i18n added — English default, German
selectable via the header switch, choice persisted in
localStorage `nostudio3d:lang:v1`; all UI chrome localized and
every entry's tagline/notes/controls carry `tagline_de` /
`notes_de` / `controls_de` in data/games.json, with dynamic
strings re-rendered on switch (cards, weekly, modal, mods,
donate, chips, load error). Pirate/hacker manifesto section
added after the hero ("Nobody needs a studio to build a world
anymore. The gate is open. Sail."). Visual polish: larger
glowing hero type, manifesto sticker chips, visible focus rings,
mobile header/filter wrapping (verified 390px, no horizontal
overflow), one-retry guard in the catalog loader. Screenshot
captions remain English (documented chrome-vs-content split).

**Verification for round 11:** provenance quoted from README
text and verified commit bodies; all five bundled frames viewed;
hosted builds author-documented and labeled Verify Build Link;
EN default + DE switch + modal + mobile QA'd in headless
Chromium (no JS errors after the loader-retry guard).

## Round 12 (2027-01-02) — systematic sweep, one survivor

Ten fresh searches (repos created ≥2027-01-02; racing/simulation/
FPS-browser variants ≥2027-01-01) returned 534 items; merged
against the catalog plus the Round 9/10/11 seen-set (1,030 repos)
→ 154 fresh. Owner sweeps: marginsystems (100 repos), darkstic
(9), web3-ai-game (3). 16 candidates probed (README provenance +
15-commit trailer scan, bodies verified); strong hits cloned and
every bundled frame viewed.

**Added (1):**

- Mech Uprising (marginsystems, MIT) — the README states: "Grok 5
  and Claude Opus 5.6 built this together." Closed in Round 10 as
  an empty repo; it has since been filled out (131 MB), so the
  revisit is justified by new evidence. Third-person mech duel
  (watch both AI pilots, or take over either machine) plus a
  wave-survival mode on Open Web Arcade → verify-build, 16+. The
  repository still `public/duel/still.webp` was viewed and passes
  as a scene frame (no HUD — not labeled gameplay);
  `public/play/foe-masks.webp` is a texture atlas and was rejected
  as an image.

**Deferred (retry failed):** The Toll — LFS frames retried via
the contents API (still returns the 131-byte pointer) and via a
git-lfs binary download (302 redirect host unreachable from the
sandbox). No honestly obtainable frame yet; stays deferred.

**Closed on provenance (no AI-build evidence in README or
trailers):** Last Island, Sunset Coast 3D, Queue Simulator
(comedy tone besides), Drone Shooter, Bloodrush, Agent Droyd
(TTS meme voices only — the Kilnheart precedent), Keepfall
(0 trailers in 30 commits), Vector Protocol, Crimson Manor 3D
(no README), Ashen Trial (empty repository), RIFTLINE.

**Closed on frames/policy:** NEOLOCK and Neon Rain (AI claims in
the repo description only, zero bundled images → no verifiable
frames), the Dropstone city (santosharron/open-world-game —
README credits the Dropstone agent, but the repo bundles no
screenshots and its police/delivery systems come without any
combat option, so it fails the strict open-world policy),
Pulau Senja (GLM-5.4 initial code per README; peaceful
flower-picking quest → strict policy). Skipped without probing:
Spider-Man/Pokémon fan-IP repos (IP risk), Hercules (cel-shaded),
Voxel Musou (voxel), Honolulu Open City (anime).

**Verification for round 12:** provenance quoted from README
text and verified commit bodies; the one bundled frame viewed;
hosted build author-documented and labeled Verify Build Link.
The fresh pool was thinner than Round 11's — most same-day repos
carry no provenance or no frames. Small and honest holds.

## Round 13 (2027-01-02) — systematic sweep, zero survivors

Fourteen searches (repos created ≥2027-01-02; FPS-browser,
bodycam, mech and wave variants ≥2027-01-01) plus owner sweeps
(marginsystems, darkstic, Aryanshaw — 78 repos, of which only
Owlhoot was a game) → 108 fresh after dedupe against 1,182 seen.
12 candidates probed (README + 15-commit trailer scan, bodies
verified); five passed provenance and were clone-checked.

**Deferred — provenance passes, frames unreachable (Git-LFS):**

- IronTalon (bp-shirai/IronTalon-Public) — UE 5.9 cockpit mech
  combat with two missions, nine "Co-Authored-By: Claude"
  trailers. Every screenshot in Docs/Screenshots/ is a 131-byte
  LFS pointer. Three fetch routes tried and dead: the contents
  API returns the pointer, media.githubusercontent.com is
  blocked (000), the LFS batch API answers 406/403, and the
  git-lfs binary download redirects to a blocked host. Strongest
  deferred candidate — revisit the moment an LFS route exists.
  (The Toll from Round 12 is the same deferral class.)

**Deferred — provenance passes, no frames in repo:** Mastiff VR
(merged from `claude/project-thread-*` branches; the repo holds
only texture/model assets, zero screenshots). March of the
Machines (15 Claude Sonnet 5.6 trailers, "AI generated" in the
description; only UE part assembly sheets exist — model sheets
are not gameplay frames).

**Rejected on visuals (provenance passed):** Mach Panic (Claude
Opus 5.6 trailers ×9 — flat pastel low-poly island art).
Mecha Echo (Claude co-author trailer — cover.jpg is anime
Gundam-style key art, and key art is never gameplay).

**Closed on provenance:** Room No. 13, Hadal, Slide Arena,
Dino Bodycam Unity, Mayday, Clankdown, Celestial Commander
("cursor" false positive). Skipped without probing: a Codex
skill tool (not a game), pixel/top-down/empty stubs, a UE5
marketing website, fan-IP repos.

**Verification for round 13:** zero additions — the catalog
stays at 35 entries / 54 WebPs, audit clean. Five provenance
passes teach the same lesson as Rounds 10/12: in the fresh
pool, frames are the scarce resource, and LFS pointers are
not frames. The sweep itself stays systematic; the yield
will come when same-day repos ship images outside LFS.


## Round 14 (2027-01-02) — toward 50: 454 fresh, 78 probed, one survivor

The user raised the target: continue systematic rounds until the catalog
holds at least 50 games. Round 14 ran 32 searches (repos created
≥2027-01-01; best-match variants for horror/shooter) plus owner sweeps
(marginsystems, darkstic, web3-ai-game, santosharron, FerraroGage,
tdevanshu1-cell) → 1,122 raw items → **454 fresh** after dedupe against
1,290 seen. 78 candidates were probed (README + 15-commit trailer scan,
bodies verified) across three waves; every provenance pass was
clone-checked and every bundled frame viewed.

**Added (1): EOB3dGodot** (lelecanfora/EOB3dGodot) — Godot first-person
dungeon crawler rebuilding Eye of the Beholder (1991) in real 3D;
"Co-Authored-By: Claude Opus 5.6" verified on the teaser commit.
`media/lever.webp` (skeletons through the iron door, party HUD) passed
as gameplay; `media/teaser.webp` frame 0 (torchlit red-stone corridor)
labeled scene. Code GPL-3.0, art under separate licences (some pictures
generated with AI per the repo's LICENSES.md). Honest scope note in the
entry: the repo ships no original game files — levels 1–3 build from the
player's own GOG copy, a small built-in level is included. Desktop
build, verify-build, 16+. Catalog now **36 entries / 56 WebPs**.

**Provenance passes rejected on frames/policy (Wave 1):** rum-and-ruin
(pixel-art title card only), trinity-wars-race-the-candle (neon key art
only), negative-hotel-vesper / scifi-shooter / SubSimGame /
orango-the-hollow / kurtjr arena-shooter (zero bundled images),
old-habits-boston (Godot splash only), dark-fantasy-dungeon-crawler
(HUD spec sheet + addon assets), Onlina (Minecraft-like voxel city),
AR-Combat-Arena (flat mobile boss-arena HUD frames), the-counting-night
(font assets only, PS1 horror), made-with-claude/living-world (cute
peaceful planet, no combat).

**Wave 2:** Wickfall rejected — README provenance passes (Claude Code
code, Gemini-generated source pictures cut/recoloured in-game), but the
frames are top-down 2D sprites, not 3D. Untitled-Tank-Simulator-,
bandshot, lanternspire-vs (pose sheets), deadframe, TUE (portraits/
model images only), Rapaoly: no usable gameplay frames. EOB3dGodot is
the Wave-2 survivor integrated above.

**Wave 3 (30 probed):** provenance passes rejected — ArkTangent
(README: "planned, written and programmed by Claude" + Opus 5.6
trailers, but a 240×320 vertical bullet-hell — 2D), DungeonCrawlerClaudio
(Claude code + Gemini illustrations, but a 2D map board), Davetheduck03/
dungeon-crawler-ai (Claude trailer, zero images), kostyc/tank-wars-
evolution-bench (four-model benchmark; macOS-only zips, zero bundled
frames), Apkbuilder666/open-world-driving-game-in-ue5 (Saltline driving
project — title collides with the catalog's Saltline FPS and its assets
sit behind Git LFS; not a distinct honest entry here). gen-ascii-game
closed (AI claims are keyword tags only), nearby-labs/steal-every-gem
closed (Bloodshot media pipeline is not game-code provenance). All
other Wave-3 candidates: no README evidence and no trailers.

**Deferred (unchanged):** IronTalon and The Toll — LFS retest failed
again (batch API 403 "Resource not accessible by integration" even with
an authenticated token); revisit only if an LFS route or a non-LFS frame
appears.

**Verification for round 14:** provenance quoted from README text or
verified commit bodies; every integrated frame viewed; hosted/desktop
builds author-documented and labeled Verify Build Link; JSON refs ==
files audit clean after integration. The pattern of Rounds 12–13
holds: provenance is now common, honestly viewable 3D frames are the
scarce resource. 14 more survivors needed for the 50 target.


## Round 15 (2027-01-02) — widening the window: December pool pays off

Round 14's lesson (frames are scarce in the same-day pool) prompted a
wider net: 22 searches sorted by creation date, several reaching back
to mid-December 2026 (dungeon crawler, bodycam, mech combat, extraction,
heist, fps horror, zombie survival, western), plus best-match variants
and owner sweeps (lelecanfora, DabeerAzeez, BlueFluxo, whp199,
marginsystems, darkstic, kostyc, santosharron) → 965 raw unique →
**614 fresh** after dedupe against 1,862 seen. 32 candidates probed in
Wave 1 (README + 15-commit trailers, bodies verified); 11 passed
provenance, every frame viewed.

**Added (3):**

- **Blood Dungeon 3D** (omd01/blood-dungeon-3d, MIT) — Blood-engine
  first-person dungeon shooter for Windows; every level/monster/sound
  made by code, GPU ray-traced. README: "using Claude Opus 5.6 … to
  write the code"; trailers verify. `pictures/ghouls.jpg` and
  `pictures/brutes.jpg` viewed and passed as gameplay. Desktop build,
  verify-build, 18+.
- **Dernier Arrêt** (nearbycoder/dernier-arret, MIT code) — bodycam
  zombie FPS on an invented Paris métro line, own WebGPU engine (Blood/
  WASM + TypeScript twin). README "Made with Claude Code"; Claude Opus
  5.6 trailers verified. `docs/media/shot1.jpg` and `shot2.jpg` viewed
  and passed as gameplay. Browser, verify-build, 18+.
- **Kilometer 9** (0xInsiderhq/kilometer-9, MIT code) — three.js
  survival-horror story (13 steps, two endings), Claude artifact build.
  README: "Built with Claude Opus 5.6 and three.js." `media/preview.webp`
  frame 0 and `media/03_tank.jpg` viewed and passed as gameplay.
  Browser, verify-build, 18+.

Catalog now **39 entries / 62 WebPs**. 11 more survivors needed for 50.

**Provenance passes rejected on frames/style:** Skyfall Frontier
(cel/outlined orange shading), Neon Rush racing (flat neon vector
city), Low Sun (pixelated/painterly rendering), Marea (four-panel
photo-mode collage; also a no-combat open-world driving game),
Bot Arena FPS (flat pastel block arena in spectator overview),
Dead City (flat low-poly Quaternius models + title card frame),
Breakwater Nine (only a cinematic social share image — key-art class),
The Ash Bell (occult western with verified Claude trailers, but bundled
images are AI-looking cutscene stills and a titled trailer poster with
play button; the trailer itself could yield honest frames — deferred
pending frame extraction, strongest Wave-1 deferral).

**Closed on provenance:** Estação 9 (Claude Code named only as an option
for whoever implements it), DeadFrequency (Gemini is a runtime horde-
director API, not code provenance — the runtime-AI precedent), Last
Train ("generated" = its own inline-build script), and the zero-evidence
batch (thesurviveblackout, tusk-heist, deadshift, sarmasik, Passo77,
hollow-pines, forest-zombie-survival-coop, dead-zone-zombie-fps,
last-firing, makefun-dungeon-crawler, ZombieOutbreak-game,
zombie-frontier-3d, mech-combat, survivalHorror-livedemo, museum-heist,
neu-world-war-z, titan-mech-vr, titan-breakers-faultline).

**Verification for round 15:** provenance quoted from README text or
verified commit bodies; every integrated frame viewed; builds
author-documented and labeled Verify Build Link; audit refs == files
clean. The December window yielded 3 survivors from 32 probes — the
same-day pool is exhausted at this keyword set; upcoming rounds keep
widening (older windows, new terms) until 50.

## Round 16, Wave 1 (2027-01-02) — 34 probed, zero survivors

Continuing down the Round-15 fresh list (614): 34 more candidates
probed; 11 passed provenance (README statements and/or verified
Claude trailers — Horizonte Cero, Dust Moon Marshal, The Hollow Pines
(HTML), Rat Heist, SFPS, Deathpledge, Promenade, The Understudy, the
Opus-5.6 submarine eval, Bodycam-Project), and every frame viewed.
All rejected: Horizonte Cero (abstract neon-geometry arena), Dust
Moon Marshal (2D top-down icon shooter), The Understudy (halftone
comic promo composites with banner text), the submarine eval
(peaceful exploration; frames are pre-render "renders/final" shots),
Deathpledge (menu screen, flat low-poly character), Rat Heist /
SFPS / Bodycam-Project / Promenade / The Hollow Pines (zero bundled
gameplay images). Closed on provenance: the-infinite-heist (offline
scripted "AI director" is a game system, not code provenance),
tiny-dungeon ("cursor" = mouse), and the zero-evidence batch.
Catalog stays at 39 entries / 62 WebPs after Wave 1.


## Round 16, Wave 2 (2027-01-02) — two survivors: Sandridge FPS, Dead Angle

36 more candidates from the Round-15 fresh list probed (README +
trailers, bodies verified); ~20 passed provenance. Every frame viewed.

**Added (2):**

- **Sandridge FPS** (MichaelYu430/sandridge-fps, Apache-2.0 code) —
  Three.js 5v5 bomb-defusal shooter vs bots, first to 13, 34 guns,
  one desert-town map, Chinese in-game text. Claude Opus 5.6 trailers
  verified. `images/attack.jpg` (C4 plant at A) passed as gameplay;
  `images/hero.jpg` (mid lane) labeled scene. Browser, verify-build, 16+.
- **Dead Angle** (Blanc1230/dead-angle, free download, no licence
  stated) — Godot slow indoor tactical shooter ("you never see the
  entire room"), 0.9.0 preview honestly noted (Windows build checked by
  simulation only), Traditional Chinese/English UI. Claude Opus 5.6
  trailers verified. `docs/manual/img/hud.jpg` passed as gameplay;
  `docs/screenshots/residence.jpg` labeled scene. Desktop, verify-build, 16+.

Catalog now **41 entries / 66 WebPs**. 9 more survivors needed for 50.

**Rejected on frames/style (provenance passed):** Speranza Zero
(stylized mobile touch-UI look, chunky flat-shaded characters),
Night Facet heist (all bundled images are cinematic film stills),
Alpha Z (cel-outlined characters), Saltlight (2D top-down cartoon
tactics), Horizonte Cero is Wave-1; Feeding Hours (six-panel trailer
contact strip, near-black), Desert/Iron Vanguard (flat mission-select
renders), Bedroom FPS (empty-room map still — map preview class),
Cold Blaze (flat-shaded low-poly pines), STOP (abstract white/purple
mannequin arenas), Hotel Nebelquell (pre-rendered 2D point-and-click
room slides; doc image is a 4-panel dev comparison sheet), Gripen 5
(titled share card), Dungeon Loop (tiny pixel text crawler),
Lantern/Wetline RemakeBench runs (film stills + peaceful docking/
rally sims; Wetline's game was only ever driven by the model's bot),
Rat Heist/SFPS/Bodycam-Project/Promenade/The Hollow Pines (HTML)/
Coriolis (engine calibration samples)/DeadBlock (textures only)/
mini-fps-3/what-the-woods-keep (zero bundled gameplay images).

**Closed on provenance:** Periapsis (runtime AI-voice API keys, not
code provenance), Moonkey Heist ("cursor" + platform text), Border
Command (management sim; Claude mention is about agent sessions, no
clean code claim), and the zero-evidence batch of both waves.

**Verification for Round 16:** provenance quoted from README text or
verified commit bodies; every integrated frame viewed; builds
author-documented and labeled Verify Build Link; audit refs == files
clean. The December pool still yields ~1 survivor per 35 probes —
the 50 target needs several more rounds at this rate, widening
windows and terms each time.

## Round 17 — November 2026 window + 2027 term variants; Wave 1 (36 probed, 5 integrated)

Catalogue: 41 → 46 entries (9 short of 50). 18 queries (November window + Dec/Jan term variants: bodycam, submarine, built-with-claude, vibe-coded, western, tank battle, arena) → 231 repos → 189 fresh (universe now ~2,900). Wave 1 probed 36 (score ranks 0–~59, skipping obvious non-game/noise): 20 zero-evidence closes (kurz: kuratierte Cursor/Touch-Erwähnungen, "AI director"-Features, AGENTS.md-Dateinamen, Sport-Gloves, kein README) und **16 Provenienz-Pässe**. Frame-Sichtung (echte Greybox-/Pixel-/Film-Stills-Verwerfungen):

- **INTEGRIERT (5):** Last Light District (`albertshkhyan/last-light-district`, Claude-Opus-5.5-Trailer; Meshy-Zombies, eigene Texturen; `gameplay.jpg` Kopfschuss in 3rd Person + `first-person.jpg` Shotgun → beide `gameplay`, Browser, 18+,verify-build) · Operation Blackout (`nearbycoder/bodycam`, Claude-Opus-5.6-Trailer + ImageGen-Karabiner-Artwork; `public/press/hero.webp` Drohne im Bodycam-Korridor → `gameplay`, `drone.webp` schwebende Drohne → `scene`, Browser, 16+) · One More Shift (`weewooo/one-more-shift`, README: „AI-made prototype … Earlier builds credited Astra 6.3“ + Claude-Opus-5.6-Trailer; `images/firefight.jpg` → `gameplay`, Windows-Installer, 16+) · Galactic Overrun (`samautogear-commits/space-wars-web`, README „code written with Claude Code“ + Opus-5.6-Trailer; `forge.jpg` Frontliner am Außenposten → `gameplay`, Browser, 16+) · WHITEOUT (`AuguX32/WHITEOUT-Playtest`, README „developed with Claude Code (Opus 5.6)“; `lab.jpg`+`gen.jpg` Labor/Maschinenraum mit französischem Ziel-HUD → beide `gameplay`, Windows, 18+).
- **ABGELEHNT nach Framesicht:** Ashwood Manor (Grok-Bot-README-Pass, aber `04_aiming_zombie.png` reine Greybox-Kapsel-Figur) · Jacobs Zombie Outbreak (Claude-Code-README-Pass, aber `action-horde.jpg` Pixel-Sprites im 3D-Shooter) · Polaris (Claude-Opus-5.5-Trailer; nur Modell-Texturen, keine nutzbaren Shots) · EGEN (ChatGPT/Astra-README; `gate.webp` Pixel-Key-Art) · Zombies in Oberbayern (Claude-Opus-5.5-Trailer; `03-strasse.webp` 2D-Top-down) · D-Point (Claude-Opus-5.6-Trailer; `battle.jpg` reines Marketing-Render ohne HUD) · Tank vs Romans (Claude-Opus-5.6-Trailer; `art/f1.webp` flache Low-Poly-Illustration) · Umbravault (AgentiLoop-Agent-README; `combat.jpg` Browser-Fenster mit klobiger Kasten-Figur) · Bloodknuckle Zero-Image (README-„Playing against Claude“ = Feature) · MyFPS Zero-Image (Claude-Code-README, unreal-Editor ohne Bilder) · UPCAST (Claude-Code-README-Pass, aber Bild-Seite ohne Build/Source → kein ehrlicher Play-Link; `office.png` Ventilatoren-Büro-UI).
- **Provenienz-Geschlossen (kein Pass):** HTL2910/FPS-Zombie-Suong-Mu (Cursor), pdvrgaming/zombie-shooting (Cursor), junjoseph12 (AGENTS.md), Its2Pawan (Vibe-Coder-Nachname), mute-bell (ImageGen-Grafiken only), sowie 15 Null-Treffer (the-halcyon, blackline-2, dread98, LAST_STAND, riftbreakers, ironbyte kein README, outbreak (Google-AI-Studio nur in der Repo-Beschreibung), LAST-ZONE, deadzonegame, Vector, phobos („Astral“ nur Mapname), after-closing, stare-duel (CS2-Sport-Gloves), black-ice, Friendslop kein README.

WebP insgesamt 74 (vorher 66; +8). R17-Reste im frischen Pool (~150) plus Dezember-Rest werden in späteren Runden weiter probiert.

## Round 17 — Wave 2 (37 probed, 1 integrated)

Catalogue: 46 → 47 entries (3 short of 50). Wave 2 probed the next November/January candidates plus the named December lead `0xInsiderhq/coconut-simulator`: **15 Provenienz-Pässe** — 12 trailer-verifiziert (Rift Arena + Seawall FPS = Claude Opus 5.5; ArenaStrike3D = Claude Fable 5; Zombie Defense = Claude Sonnet 5.5; Shadow Strike, Tankodilna, TankFight, browser-games, Dead Hours + opus-5.6-workflow = Claude Opus 5.6; Zombie Slayer 3D = Codebuff; Ashfall Arena = Freebuff) und 3 README-Pässe (Dawn Relay „Blood and Codex“, Ashen Keep, Coconut Simulator).

- **INTEGRIERT (1):** Ashen Keep (`0xInsiderhq/ashen-keep`, MIT-Code, three.js; `01_warden.jpg` Bosskampf + `03_labyrinth.jpg` Schrotflinte → beide `gameplay`, Browser, 16+, verify-build; das `preview.webp` einer früheren Version trägt einen eingebrannten Werbeslogan und wurde nicht verwendet).
- **ABGELEHNT nach Framesicht:** opus-5.6-workflow (Workflow-Repo; `last-light.jpg` kinematischer Unreal-Koffer-Render ohne HUD, kein spielbares Spiel im Repo) · browser-games/Pulsebreak (2D Neon-Vektor) · TankFight (2D-Top-down-Cartoon-Panzer) · Tankodilna (Modell-Render auf Grün) · Coconut Simulator (helle, flache Low-Poly-Mobile-Optik; der „realistic“-Shot ist ein schwarzer Gag-Screen) · Dawn Relay (echte HUD-Shots, aber Gate-Runner-Mechanik mit flacher Low-Poly-Landschaft = Mobile-Look) · Dead Hours (450 WebPs nur Karten-/Hintergrund-Gemälde, z. B. `img/bg/street.webp` Neon-Illustration).
- **Null-Bild-Pässe:** Rift Arena, Zombie Slayer 3D, ArenaStrike3D, Shadow Strike, Ashfall Arena, Seawall FPS (keine Bilder im Repo), Zombie Defense (nur Icons).
- **Provenienz-Geschlossen:** fareed010 (`.claude/`-Skillordner = Dev-Tooling), nethackfps2 (Codex = Ingame-Item; Cursor), brogue_3d (Cursor), deadlight-outpost (make.fun-Footer), Dungeon3D (Qwen nur in der Beschreibung), sowie die Null-Treffer (Woods Outside a Cabin, Night Watch, Tank Arena (Sparidae, kein README), Battle Tank Arena, The Deep Hearth, Popelyshche, Zombie Apocalypse/Damned/Deadnight ohne README, Neon Arena 3D, Sunset Outlaws, FPS Dustline, Hellsink, Eigengott, Last Siegman, Dead Signal, Last Stand).

WebP insgesamt 76 (vorher 74; +2).
