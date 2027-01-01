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
