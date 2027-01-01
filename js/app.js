(() => {
  'use strict';

  /*
   * Deployment configuration.
   * The site is static: this file contains no API calls and no build step.
   * Wallet addresses are operator-controlled and are only used by the local
   * donation copy buttons. Always verify them on the deployed domain.
   */
  const SITE = Object.freeze({
    name: 'NoStudio3D',
    contact: 'hippie.highho@gmail.com',
    donation: Object.freeze({
      BTC: 'bc1qeqzrlfg3edrydk4s0hecakc82gp26n5p7hkc7f',
      SOL: '79KsqtJJdhKFJ9woxnYgtf3nq7HxQveafWBCtC3mxWi8',
      ETH: '0xBC3fab34f69bc9f6661608C3FB36dDdC313C42F7'
    })
  });

  const STATUS = Object.freeze({
    verified: { label: 'Verified Playable', className: 'badge--verified' },
    'repo-only': { label: 'Source / Local Build', className: 'badge--repo' },
    'verify-build': { label: 'Verify Build Link', className: 'badge--verify' }
  });

  /*
   * AI mods for existing commercial games. Every entry was researched from
   * its public project page (GitHub / Nexus Mods / Modrinth) and docs:
   * the mod download itself is free, the base game is required (and usually
   * paid), and optional cloud AI services can cost money — labels below say
   * so explicitly. Unofficial fan projects; mod at your own risk.
   */
  const AI_MODS = Object.freeze([
    {
      id: 'mantella-skyrim',
      title: 'Mantella — Skyrim',
      base_game: 'The Elder Scrolls V: Skyrim (SE / AE / VR)',
      ai_function: 'AI NPC conversation: speech → LLM → voiced reply',
      description: 'Talk to any NPC by voice or text. A language model answers in character with memory of past conversations and world events, and NPCs can follow, trade, travel or cast spells. Runs with local models (Ollama, LM Studio, KoboldCpp) or cloud APIs; voices via Piper, xVASynth or XTTS.',
      requirements: 'Base game, SKSE + Address Library, SkyUI, mod manager. A local LLM needs about 6 GB free RAM/VRAM (12–15 GB recommended).',
      cost: 'Free & open source; optional cloud APIs may charge',
      license: 'AGPL-3.0',
      download_url: 'https://github.com/art-from-the-machine/Mantella'
    },
    {
      id: 'mantella-fallout-4',
      title: 'Mantella — Fallout 4',
      base_game: 'Fallout 4 (desktop / VR)',
      ai_function: 'AI NPC conversation: speech → LLM → voiced reply',
      description: 'The Fallout 4 build of Mantella: speak to any NPC out loud or by text and hear a generated reply in the character voice, with memory and in-game actions. Supports 600+ hand-written NPC backstories, local LLMs or OpenAI/OpenRouter.',
      requirements: 'Base game, F4SE (version matched to your game build) + Address Library, mod manager. Local LLM: at least 6 GB free RAM/VRAM.',
      cost: 'Free & open source; optional cloud APIs may charge',
      license: 'AGPL-3.0',
      download_url: 'https://art-from-the-machine.github.io/Mantella/pages/installation_fallout4.html'
    },
    {
      id: 'cyberpunk-ai-npc',
      title: 'AI NPC — Cyberpunk 2077',
      base_game: 'Cyberpunk 2077',
      ai_function: 'LLM conversation with TTS voices for every NPC',
      description: 'Night City characters answer you in their own generated voices — face to face, by text or holo call — with a memory that follows your save. The free mode needs no account; alternatively bring an OpenRouter key or run the included local GPU model pack. Offers a redscript API for other modders.',
      requirements: 'Base game plus RED4ext, redscript, Codeware, Mod Settings, NightlyNow Core and the AI NPC Audio pack. 16 GB RAM recommended.',
      cost: 'Free download; free tier included, optional API or local-model costs',
      license: 'Free download; proprietary mod license — see Nexus page',
      download_url: 'https://www.nexusmods.com/cyberpunk2077/mods/37732'
    },
    {
      id: 'cyberpunk-ai-companions',
      title: 'AI Companions (LLM) — Cyberpunk 2077',
      base_game: 'Cyberpunk 2077',
      ai_function: 'Talkable AI companions: voice/text chat, calls, shared memory',
      description: 'Invite named characters or street NPCs as companions and talk by voice or text. Lore-based personalities, lip sync, facial expression and gestures, group conversations, phone chats and holocalls. Runs locally or on free cloud tiers (Convai / Mistral).',
      requirements: 'Base game (docs target 2.5 / 2.51), Windows 10/11; install with Vortex or MO2. A Nexus account is needed for the download.',
      cost: 'Free download; local or free-tier cloud options',
      license: 'Free download; see Nexus page for third-party model licenses',
      download_url: 'https://www.nexusmods.com/cyberpunk2077/mods/35436'
    },
    {
      id: 'bg3-ai-roleplaying',
      title: 'BG3 AI Open-Ended Roleplaying',
      base_game: "Baldur's Gate 3",
      ai_function: 'Open-ended LLM roleplay replies (in-world text)',
      description: 'Type anything to any character and get an open-ended generated reply above their head, with personalities you can program and automatic memories of events (level-ups, damage, deaths, conversations). A small Godot companion app forwards requests to OpenRouter. Contains no AI voices.',
      requirements: 'Base game plus BG3 Script Extender and an OpenRouter account/key.',
      cost: 'Free download; OpenRouter usage may cost depending on the model chosen',
      license: 'Free download; see Nexus page',
      download_url: 'https://www.nexusmods.com/baldursgate3/mods/18744'
    },
    {
      id: 'just-ai-villagers',
      title: 'Just AI Villagers — Minecraft',
      base_game: 'Minecraft: Java Edition (Fabric)',
      ai_function: 'Local LLM villager dialogue with personality and memory',
      description: 'Every villager becomes an individual with a personality, speech style and memory, reacts to events and weather, and villagers chat with each other at dusk. Everything runs locally through Ollama — no cloud, no API costs — in 9 languages including German, with built-in fallback lines when no AI backend answers.',
      requirements: 'Base game, Fabric Loader + Fabric API, Ollama running locally with a downloaded model (e.g. gemma3:4b, about 800 MB).',
      cost: 'Free download; AI runs locally, no API costs',
      license: 'Free download; license see Modrinth project page',
      download_url: 'https://modrinth.com/mod/just-ai-villagers'
    }
  ]);

  const FACET_KEYS = ['genre', 'runtime', 'engine', 'hardware', 'ai'];
  const SORT_OPTIONS = ['newest', 'az', 'engine', 'hardware'];
  const RATING_STORAGE_KEY = 'nostudio3d:ratings:v1';
  const RATING_VALUES = [1, 2, 3, 4, 5];
  const HARDWARE_RANK = {
    'Low-Spec / iGPU': 0,
    'Mid-Range': 1,
    'Heavy / GPU': 2
  };

  const state = {
    games: [],
    query: '',
    genre: '',
    runtime: '',
    engine: '',
    hardware: '',
    ai: '',
    sort: 'newest',
    ratings: {}
  };

  const els = {};
  let activeModal = null;
  let lastTrigger = null;
  let carousel = null;
  let fallbackCounter = 0;
  const cardPreviewTimers = new Map();

  /* --------------------------------------------------------------------------
     Small pure helpers. They are also exposed at the end for smoke tests.
     -------------------------------------------------------------------------- */

  function filterGames(games, filters = {}) {
    const terms = String(filters.query || '')
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return games.filter((game) => {
      if (!game || String(game.dimension || '').toUpperCase() !== '3D') {
        return false;
      }
      if (filters.genre && game.genre !== filters.genre) return false;
      if (filters.runtime && game.runtime !== filters.runtime) return false;
      if (filters.engine && game.engine !== filters.engine) return false;
      if (filters.hardware && game.hardware !== filters.hardware) return false;
      if (filters.ai && game.ai_model !== filters.ai) return false;

      const tags = Array.isArray(game.tags) ? game.tags : [];
      const haystack = [
        game.title,
        game.tagline,
        game.engine,
        game.ai_model,
        game.genre,
        game.hardware,
        ...tags
      ].join(' ').toLowerCase();

      return terms.every((term) => haystack.includes(term));
    });
  }

  function sortGames(games, sort = 'newest') {
    const sorted = [...games];
    sorted.sort((a, b) => {
      if (sort === 'az') {
        return String(a.title).localeCompare(String(b.title), 'en');
      }
      if (sort === 'engine') {
        return String(a.engine).localeCompare(String(b.engine), 'en')
          || String(a.title).localeCompare(String(b.title), 'en');
      }
      if (sort === 'hardware') {
        const rankA = HARDWARE_RANK[a.hardware] ?? 99;
        const rankB = HARDWARE_RANK[b.hardware] ?? 99;
        return rankA - rankB
          || String(a.title).localeCompare(String(b.title), 'en');
      }
      return String(b.added_date || '').localeCompare(String(a.added_date || ''))
        || String(a.title).localeCompare(String(b.title), 'en');
    });
    return sorted;
  }

  function getStatusInfo(status) {
    return STATUS[status] || { label: 'Catalog Entry', className: 'badge--repo' };
  }

  // Editorial age guidance (not an official PEGI/USK rating) from data/games.json.
  function ageBadgeMarkup(game) {
    return game && game.age_rating
      ? `<span class="badge badge--age" title="Editorial age guidance, not an official rating">Age ${escapeHtml(game.age_rating)}</span>`
      : '';
  }

  /* --------------------------------------------------------------------------
     HTML and URL safety helpers
     -------------------------------------------------------------------------- */

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));
  }

  function safeExternalUrl(value) {
    if (!value || typeof value !== 'string') return '';
    try {
      // Catalog links must be absolute HTTP(S) URLs, not accidental relative links.
      const url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }

  function localAssetUrl(value) {
    if (!value || typeof value !== 'string' || !value.trim()) return '';
    const candidate = value.trim();
    // Screenshots are local catalog assets. Remote, protocol-relative and
    // path-traversing URLs are intentionally rejected.
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(candidate)) return '';
    if (candidate.split(/[\\/]/).includes('..')) return '';
    try {
      const base = new URL(document.baseURI);
      const url = new URL(candidate, base);
      if (url.origin !== base.origin || url.protocol !== base.protocol) return '';
      const baseDirectory = base.pathname.slice(0, base.pathname.lastIndexOf('/') + 1);
      if (!url.pathname.startsWith(baseDirectory)) return '';
      return candidate;
    } catch (error) {
      return '';
    }
  }

  function domId(value) {
    return String(value || 'game').replace(/[^a-zA-Z0-9_-]/g, '-');
  }

  function truncate(value, length) {
    const text = String(value || '');
    return text.length > length ? `${text.slice(0, length - 1)}…` : text;
  }

  function hashString(value) {
    let hash = 0;
    for (let index = 0; index < String(value).length; index += 1) {
      hash = ((hash << 5) - hash + String(value).charCodeAt(index)) | 0;
    }
    return Math.abs(hash);
  }

  function normalizeRating(value) {
    const number = Number(value);
    return Number.isInteger(number) && number >= 1 && number <= 5 ? number : 0;
  }

  function getWeekStart(value = new Date()) {
    const input = value instanceof Date ? value : new Date(value);
    const date = new Date(input.getTime());
    if (Number.isNaN(date.getTime())) return getWeekStart(new Date());
    date.setUTCHours(0, 0, 0, 0);
    // ISO weeks start on Monday. All calculations use UTC so the feature is
    // stable for every visitor during the same calendar week.
    date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
    return date;
  }

  function getWeekKey(value = new Date()) {
    return getWeekStart(value).toISOString().slice(0, 10);
  }

  function getWeeklyGame(games, value = new Date()) {
    const candidates = (Array.isArray(games) ? games : []).filter((game) =>
      game && String(game.dimension || '').toUpperCase() === '3D'
      && game.status === 'verified' && safeExternalUrl(game.play_url)
    ).sort((a, b) => String(a.id).localeCompare(String(b.id), 'en'));
    const pool = candidates.length ? candidates : (Array.isArray(games) ? games : []).filter((game) =>
      game && String(game.dimension || '').toUpperCase() === '3D'
    ).sort((a, b) => String(a.id).localeCompare(String(b.id), 'en'));
    if (!pool.length) return null;
    const identity = pool.map((game) => game.id).join('|');
    return pool[hashString(`${getWeekKey(value)}|${identity}`) % pool.length];
  }

  function formatDate(value) {
    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return String(value || '');
    return new Intl.DateTimeFormat('en', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC'
    }).format(date);
  }

  /* --------------------------------------------------------------------------
     Local-only ratings. Nothing is sent to a server or included in SEO data.
     Invalid or unavailable browser storage never prevents the catalog working.
     -------------------------------------------------------------------------- */

  function loadRatings() {
    let stored = {};
    try {
      const parsed = JSON.parse(window.localStorage.getItem(RATING_STORAGE_KEY) || '{}');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) stored = parsed;
    } catch (error) {
      stored = {};
    }
    return Object.fromEntries(Object.entries(stored)
      .map(([id, value]) => [id, normalizeRating(value)])
      .filter(([, value]) => value > 0));
  }

  function saveRatings() {
    try {
      window.localStorage.setItem(RATING_STORAGE_KEY, JSON.stringify(state.ratings));
      return true;
    } catch (error) {
      return false;
    }
  }

  function ratingText(gameId) {
    const rating = state.ratings[gameId] || 0;
    return rating ? `Your rating: ${rating}/5` : 'Not rated locally';
  }

  function ratingMarkup(game) {
    const current = state.ratings[game.id] || 0;
    const title = escapeHtml(game.title);
    return `<div class="rating" data-rating-game="${escapeHtml(game.id)}">
      <div class="rating__heading"><span>Your rating</span><span class="rating__value" data-rating-value aria-live="polite">${current ? `${current}/5` : 'Not rated'}</span></div>
      <div class="rating__stars" role="group" aria-label="Rate ${title} from 1 to 5 in this browser">
        ${RATING_VALUES.map((value) => `<button class="rating__star${value <= current ? ' is-active' : ''}" type="button" data-rate="${value}" data-rating-game="${escapeHtml(game.id)}" aria-label="Rate ${title} ${value} out of 5" aria-pressed="${value === current}">★</button>`).join('')}
      </div>
      <div class="rating__footer"><span>Saved only in this browser</span><button class="rating__clear" type="button" data-clear-rating="${escapeHtml(game.id)}" ${current ? '' : 'hidden'}>Clear</button></div>
    </div>`;
  }

  function updateRatingUi() {
    document.querySelectorAll('.rating[data-rating-game]').forEach((group) => {
      const id = group.dataset.ratingGame;
      const current = state.ratings[id] || 0;
      group.querySelectorAll('[data-rate]').forEach((button) => {
        const value = Number(button.dataset.rate);
        button.classList.toggle('is-active', value <= current);
        button.setAttribute('aria-pressed', String(value === current));
      });
      const value = group.querySelector('[data-rating-value]');
      if (value) value.textContent = current ? `${current}/5` : 'Not rated';
      const clear = group.querySelector('[data-clear-rating]');
      if (clear) clear.hidden = !current;
    });
    document.querySelectorAll('[data-card-rating]').forEach((element) => {
      element.textContent = ratingText(element.dataset.cardRating);
    });
  }

  function setRating(gameId, value) {
    if (!state.games.some((game) => game.id === gameId)) return false;
    const rating = normalizeRating(value);
    if (!rating) return false;
    state.ratings[gameId] = rating;
    saveRatings();
    updateRatingUi();
    return true;
  }

  function clearRating(gameId) {
    if (!state.games.some((game) => game.id === gameId)) return false;
    delete state.ratings[gameId];
    saveRatings();
    updateRatingUi();
    return true;
  }

  /* --------------------------------------------------------------------------
     Deterministic, high-contrast SVG fallback for missing screenshots.
     The SVG is always behind the img element; an image error simply removes
     the img and leaves this illustration visible. No broken-image icon appears.
     -------------------------------------------------------------------------- */

  function fallbackSvg(game, caption, hasImage, altText) {
    fallbackCounter += 1;
    const id = `nostudio-fallback-${fallbackCounter}`;
    const seed = hashString(game.id);
    const shift = seed % 180;
    const title = truncate(String(game.title || '3D game').toUpperCase(), 30);
    const subtitle = truncate(caption || 'Illustrated 3D preview', 72);
    const accessibility = hasImage
      ? 'aria-hidden="true" focusable="false"'
      : `role="img" aria-label="${escapeHtml(altText)}"`;
    const footer = hasImage
      ? 'ILLUSTRATED PREVIEW · SCREENSHOT NOT LOADED'
      : 'ILLUSTRATED PREVIEW · NO SCREENSHOT BUNDLED';

    return `<svg class="screenshot__fallback" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" ${accessibility}>
      <defs>
        <pattern id="${id}-grid" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M56 0H0V56" fill="none" stroke="#fafafa" stroke-opacity=".14" stroke-width="2"/>
        </pattern>
        <linearGradient id="${id}-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#3f3f46" stop-opacity=".55"/>
          <stop offset="1" stop-color="#d4d4d8" stop-opacity=".10"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="#0c0c0c"/>
      <rect width="1280" height="720" fill="url(#${id}-grid)"/>
      <path d="M0 570 390 190 735 485 ${1120 + shift} 90V720H0Z" fill="url(#${id}-glow)"/>
      <path d="M0 625 365 275 735 545 ${1240 - shift} 220" fill="none" stroke="#d4d4d8" stroke-width="5" stroke-opacity=".5"/>
      <circle cx="${1070 - shift / 2}" cy="150" r="92" fill="none" stroke="#fafafa" stroke-width="3" stroke-opacity=".45"/>
      <circle cx="${1070 - shift / 2}" cy="150" r="58" fill="none" stroke="#d4d4d8" stroke-width="2" stroke-opacity=".35"/>
      <text x="64" y="104" fill="#fafafa" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="700" letter-spacing="4">NOSTUDIO3D / 3D PREVIEW</text>
      <text x="64" y="340" fill="#fafafa" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="800" letter-spacing="-1">${escapeHtml(title)}</text>
      <text x="64" y="397" fill="#a1a1aa" font-family="Arial, Helvetica, sans-serif" font-size="25">${escapeHtml(subtitle)}</text>
      <text x="64" y="654" fill="#d4d4d8" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="3">${footer}</text>
    </svg>`;
  }

  function screenshotSourceLabel(screenshot) {
    const source = screenshot && screenshot.source;
    const sourceLabel = source === 'live'
      ? 'Local live capture'
      : source === 'local capture' ? 'Local capture'
      : source === 'press screenshot' ? 'Press screenshot'
      : source === 'repository' ? 'Repository' : 'Illustration';
    const kinds = {
      gameplay: 'Gameplay', menu: 'Menu', scene: 'Scene preview', map: 'Map',
      comparison: 'Comparison', chart: 'Chart', artwork: 'Artwork'
    };
    const kind = screenshot && screenshot.kind ? kinds[screenshot.kind] : '';
    return kind && kind !== 'Gameplay' ? `${sourceLabel} · ${kind}` : sourceLabel;
  }

  function screenshotCaption(screenshot) {
    const caption = screenshot && screenshot.caption
      ? screenshot.caption
      : 'Illustrated 3D preview';
    const credit = screenshot && screenshot.credit ? ` · ${screenshot.credit}` : '';
    return `${screenshotSourceLabel(screenshot)} · ${caption}${credit}`;
  }

  function screenshotMarkup(game, screenshot, context, eager = false) {
    const caption = screenshot && screenshot.caption
      ? screenshot.caption
      : 'Illustrated 3D preview';
    const src = screenshot ? localAssetUrl(screenshot.src) : '';
    const altText = `${game.title} — ${caption}`;
    const image = src
      ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(altText)}" width="1280" height="720" ${eager ? '' : 'loading="lazy"'} decoding="async">`
      : '';
    const sourceLabel = screenshotSourceLabel(screenshot);
    return `<div class="screenshot" data-context="${escapeHtml(context)}">${fallbackSvg(game, caption, Boolean(src), altText)}${image}<span class="screenshot__source" data-screenshot-source>${escapeHtml(sourceLabel)}</span></div>`;
  }

  function attachImageFallbacks(root) {
    root.querySelectorAll('.screenshot img').forEach((image) => {
      const removeFailedImage = () => {
        if (!image.isConnected) return;
        const fallback = image.parentElement
          ? image.parentElement.querySelector('.screenshot__fallback')
          : null;
        if (fallback) {
          fallback.removeAttribute('aria-hidden');
          fallback.removeAttribute('focusable');
          fallback.setAttribute('role', 'img');
          fallback.setAttribute('aria-label', image.alt || '3D game preview');
        }
        image.remove();
      };
      image.addEventListener('error', removeFailedImage, { once: true });
      // Handle an already-cached failure as well as a later network error.
      if (image.complete && image.naturalWidth === 0) removeFailedImage();
    });
  }

  /* --------------------------------------------------------------------------
     Catalog rendering
     -------------------------------------------------------------------------- */

  function playActionMarkup(game, playUrl, modal = false) {
    if (playUrl && game.status === 'verified') {
      const label = modal ? 'PLAY NOW' : 'PLAY';
      return `<a class="btn btn--play" href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Play ${escapeHtml(game.title)}">${label} <span aria-hidden="true">↗</span></a>`;
    }
    if (playUrl) {
      const label = game.runtime === 'Desktop Build' ? 'VIEW BUILD' : 'OPEN BUILD LINK';
      return `<a class="btn btn--ghost" href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;
    }
    const label = modal ? 'PLAY · BUILD REQUIRED' : 'PLAY · BUILD';
    return `<button class="btn btn--play" type="button" disabled title="No hosted play URL — open the repository for build instructions">${label}</button>`;
  }

  function createGameCard(game) {
    const status = getStatusInfo(game.status);
    const playUrl = safeExternalUrl(game.play_url);
    const repoUrl = safeExternalUrl(game.repo_url);
    const firstScreenshot = Array.isArray(game.screenshots) ? game.screenshots[0] : null;
    const titleId = `card-title-${domId(game.id)}`;
    const playAction = playActionMarkup(game, playUrl);
    const repoAction = repoUrl
      ? `<a class="btn btn--ghost" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(game.title)} repository">REPO <span aria-hidden="true">↗</span></a>`
      : '';

    const card = document.createElement('article');
    card.className = 'game-card';
    card.dataset.gameId = game.id;
    card.dataset.previewIndex = '0';
    card.setAttribute('aria-labelledby', titleId);
    card.innerHTML = `
      <div class="card__media">
        ${screenshotMarkup(game, firstScreenshot, `card-${game.id}`)}
        <div class="card__badges">
          <span class="badge badge--3d">3D</span>
          ${ageBadgeMarkup(game)}
          <span class="badge">${escapeHtml(game.runtime)}</span>
          <span class="badge ${status.className}">${escapeHtml(status.label)}</span>
        </div>
        <span class="card__hover">${game.screenshots && game.screenshots.length > 1 ? 'Hover to cycle previews · open for gallery' : 'Open for gallery'}</span>
      </div>
      <div class="card__body">
        <h2 class="card__title" id="${escapeHtml(titleId)}">${escapeHtml(game.title)}</h2>
        <p class="card__tagline" title="${escapeHtml(game.tagline)}">${escapeHtml(game.tagline)}</p>
        <span class="card__rating" data-card-rating="${escapeHtml(game.id)}">${escapeHtml(ratingText(game.id))}</span>
        <ul class="spec-chips" aria-label="Game specifications">
          <li class="spec-chip spec-chip--engine">Engine: ${escapeHtml(game.engine)}</li>
          <li class="spec-chip">Hardware: ${escapeHtml(game.hardware)}</li>
          <li class="spec-chip" title="${escapeHtml(game.license)}">License: ${escapeHtml(game.license)}</li>
          <li class="spec-chip spec-chip--ai" title="${escapeHtml(game.ai_model)}">AI: ${escapeHtml(game.ai_model)}</li>
        </ul>
        <div class="card__actions">
          ${playAction}
          ${repoAction}
          <button class="btn card__gallery" type="button" data-game-open="${escapeHtml(game.id)}" aria-label="Screenshots and specifications for ${escapeHtml(game.title)}">SCREENSHOTS &amp; SPECS</button>
        </div>
      </div>`;
    card.addEventListener('pointerenter', () => startCardPreview(card));
    card.addEventListener('pointerleave', () => stopCardPreview(card));
    card.addEventListener('focusin', () => startCardPreview(card));
    card.addEventListener('focusout', (event) => {
      if (!card.contains(event.relatedTarget)) stopCardPreview(card);
    });
    attachImageFallbacks(card);
    return card;
  }

  function showCardScreenshot(card, index) {
    const game = state.games.find((entry) => entry.id === card.dataset.gameId);
    const screenshots = game && Array.isArray(game.screenshots) ? game.screenshots : [];
    const current = card.querySelector('.screenshot');
    if (!game || !screenshots.length || !current) return;
    const nextIndex = ((index % screenshots.length) + screenshots.length) % screenshots.length;
    const template = document.createElement('template');
    template.innerHTML = screenshotMarkup(game, screenshots[nextIndex], `card-${game.id}-${nextIndex}`);
    const replacement = template.content.firstElementChild;
    current.replaceWith(replacement);
    card.dataset.previewIndex = String(nextIndex);
    attachImageFallbacks(replacement);
  }

  function startCardPreview(card) {
    const game = state.games.find((entry) => entry.id === card.dataset.gameId);
    if (!game || !Array.isArray(game.screenshots) || game.screenshots.length < 2 || cardPreviewTimers.has(card)) return;
    const timer = window.setInterval(() => {
      const next = (Number(card.dataset.previewIndex || 0) + 1) % game.screenshots.length;
      showCardScreenshot(card, next);
    }, 1800);
    cardPreviewTimers.set(card, timer);
  }

  function stopCardPreview(card) {
    const timer = cardPreviewTimers.get(card);
    if (timer) window.clearInterval(timer);
    cardPreviewTimers.delete(card);
    if (card.isConnected) showCardScreenshot(card, 0);
  }

  function stopAllCardPreviews(reset = false) {
    cardPreviewTimers.forEach((timer, card) => {
      window.clearInterval(timer);
      if (reset && card.isConnected) showCardScreenshot(card, 0);
    });
    cardPreviewTimers.clear();
  }

  function hasAdContent(slot) {
    return Boolean(slot && (slot.children.length > 0 || slot.textContent.trim().length > 0));
  }

  function prepareAdSlots() {
    document.querySelectorAll('.ad-slot').forEach((slot) => {
      slot.hidden = !hasAdContent(slot);
    });
  }

  function getVisibleGames() {
    return sortGames(filterGames(state.games, state), state.sort);
  }

  function updateFacetStyles() {
    FACET_KEYS.forEach((key) => {
      const select = els.facets[key];
      const facet = select ? select.closest('.facet') : null;
      if (facet) facet.classList.toggle('facet--active', Boolean(state[key]));
    });
    if (els.sort) {
      const facet = els.sort.closest('.facet');
      if (facet) facet.classList.toggle('facet--active', state.sort !== 'newest');
    }
  }

  function renderCatalog() {
    if (!els.grid) return;
    stopAllCardPreviews();
    updateFacetStyles();
    const visible = getVisibleGames();
    const midAd = document.getElementById('adSlotMid');
    let insertedMidAd = false;

    // Remove only rendered cards and temporarily detach the reusable ad slot.
    // Keeping the slot alive lets an operator update it without reloading the page.
    if (midAd) midAd.remove();
    els.grid.querySelectorAll('.game-card').forEach((card) => card.remove());
    visible.forEach((game, index) => {
      els.grid.appendChild(createGameCard(game));
      if (index === 5 && visible.length >= 8 && hasAdContent(midAd)) {
        midAd.hidden = false;
        els.grid.appendChild(midAd);
        insertedMidAd = true;
      }
    });

    if (midAd && !insertedMidAd) {
      midAd.hidden = true;
      els.grid.appendChild(midAd);
    }
    els.grid.hidden = visible.length === 0;
    if (els.emptyState) els.emptyState.hidden = visible.length !== 0;
    if (els.resultCount) {
      els.resultCount.innerHTML = `Showing <strong>${visible.length}</strong> of ${state.games.length} 3D catalog entries`;
    }
    if (els.statGames) els.statGames.textContent = String(state.games.length);
    if (els.statEngines) {
      els.statEngines.textContent = String(new Set(state.games.map((game) => game.engine)).size);
    }
    renderActiveChips();
  }

  function renderWeeklyFeature() {
    if (!els.weekly || !els.weeklyBody) return;
    const game = getWeeklyGame(state.games);
    if (!game) {
      els.weekly.hidden = true;
      els.weeklyBody.innerHTML = '';
      return;
    }
    const weekStart = getWeekStart();
    const weekEnd = new Date(weekStart);
    weekEnd.setUTCDate(weekEnd.getUTCDate() + 6);
    const firstScreenshot = Array.isArray(game.screenshots) ? game.screenshots[0] : null;
    const playUrl = safeExternalUrl(game.play_url);
    const repoUrl = safeExternalUrl(game.repo_url);
    const status = getStatusInfo(game.status);
    els.weeklyBody.innerHTML = `
      <div class="weekly__grid">
        <div class="weekly__media">${screenshotMarkup(game, firstScreenshot, `weekly-${game.id}`, true)}</div>
        <div class="weekly__content">
          <p class="legal__eyebrow">Weekly spotlight · <time datetime="${weekStart.toISOString().slice(0, 10)}">${formatDate(weekStart.toISOString().slice(0, 10))} – ${formatDate(weekEnd.toISOString().slice(0, 10))}</time></p>
          <h2 id="weeklyTitle">${escapeHtml(game.title)}</h2>
          <p class="weekly__tagline">${escapeHtml(game.tagline)}</p>
          <div class="game-modal__badges">
            <span class="badge badge--3d">3D</span>
          ${ageBadgeMarkup(game)}<span class="badge">${escapeHtml(game.runtime)}</span><span class="badge ${status.className}">${escapeHtml(status.label)}</span>
          </div>
          <div class="weekly__actions">
            ${playActionMarkup(game, playUrl)}
            ${repoUrl ? `<a class="btn btn--ghost" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">REPO <span aria-hidden="true">↗</span></a>` : ''}
            <button class="btn btn--ghost" type="button" data-game-open="${escapeHtml(game.id)}">DETAILS &amp; RATING</button>
          </div>
          ${ratingMarkup(game)}
        </div>
      </div>
      <p class="weekly__note">A deterministic catalog pick for this UTC week. It changes when the week or catalog changes; no account or server is involved.</p>`;
    els.weekly.hidden = false;
    attachImageFallbacks(els.weeklyBody);
    updateRatingUi();
  }

  function renderActiveChips() {
    if (!els.activeChips) return;
    const chips = [];
    if (state.query.trim()) chips.push({ key: 'query', label: `Search: ${state.query.trim()}` });
    const labels = {
      genre: 'Genre',
      runtime: 'Runtime',
      engine: 'Engine',
      hardware: 'Hardware',
      ai: 'AI pipeline'
    };
    FACET_KEYS.forEach((key) => {
      if (state[key]) chips.push({ key, label: `${labels[key]}: ${state[key]}` });
    });
    if (state.sort !== 'newest') {
      const sortLabels = { az: 'Sort: A–Z', engine: 'Sort: Engine', hardware: 'Sort: Hardware-Friendly' };
      chips.push({ key: 'sort', label: sortLabels[state.sort] });
    }

    els.activeChips.innerHTML = chips.map((chip) => `
      <button class="chip" type="button" data-clear-filter="${escapeHtml(chip.key)}" aria-label="Remove ${escapeHtml(chip.label)} filter">
        ${escapeHtml(chip.label)} <span class="chip__x" aria-hidden="true">×</span>
      </button>`).join('');
    els.activeChips.hidden = chips.length === 0;
  }

  function populateAiOptions() {
    if (!els.facets.ai) return;
    const values = [...new Set(state.games.map((game) => game.ai_model).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'en'));
    els.facets.ai.innerHTML = '<option value="">All pipelines</option>' + values.map((value) =>
      `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join('');
  }

  function showLoadError() {
    if (!els.grid) return;
    els.grid.innerHTML = '';
    els.grid.hidden = true;
    if (els.emptyState) {
      els.emptyState.hidden = false;
      els.emptyState.innerHTML = `
        <h2 class="empty-state__title">Catalog unavailable</h2>
        <p class="empty-state__text">The static data file could not be loaded. Check that <a href="data/games.json">data/games.json</a> is deployed beside this page.</p>`;
    }
    if (els.resultCount) els.resultCount.textContent = 'Catalog unavailable';
    console.error('NoStudio3D could not load data/games.json.');
  }

  function loadGames() {
    fetch('data/games.json', { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Catalog JSON must be an array.');
        // The dimension check is intentional: 2D-only entries never reach the grid.
        state.games = data.filter((game) => game && String(game.dimension || '').toUpperCase() === '3D');
        state.ratings = loadRatings();
        populateAiOptions();
        renderWeeklyFeature();
        syncFromLocation();
        injectStructuredData();
      })
      .catch(showLoadError);
  }

  /* --------------------------------------------------------------------------
     Game detail modal and screenshot carousel
     -------------------------------------------------------------------------- */

  function renderGameModal(game) {
    if (!els.gameModalBody) return;
    const status = getStatusInfo(game.status);
    const playUrl = safeExternalUrl(game.play_url);
    const repoUrl = safeExternalUrl(game.repo_url);
    const items = Array.isArray(game.screenshots) && game.screenshots.length
      ? game.screenshots
      : [{ src: '', caption: 'Illustrated 3D preview' }];
    const titleId = 'gameModalTitle';
    const slides = items.map((screenshot, index) => `
      <div class="carousel__slide" data-slide="${index}" ${index === 0 ? '' : 'hidden'}>
        ${screenshotMarkup(game, screenshot, `modal-${game.id}-${index}`, index === 0)}
      </div>`).join('');
    const dots = items.map((screenshot, index) => `
      <button class="carousel__dot" type="button" data-carousel-dot="${index}" aria-label="Screenshot ${index + 1}: ${escapeHtml(screenshot.caption || '3D preview')}" ${index === 0 ? 'aria-current="true"' : ''}></button>`).join('');
    const playAction = playActionMarkup(game, playUrl, true);
    const repoAction = repoUrl
      ? `<a class="btn btn--ghost" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">OPEN REPOSITORY <span aria-hidden="true">↗</span></a>`
      : '';

    els.gameModalBody.innerHTML = `
      <div class="game-modal__top">
        <div class="carousel" aria-label="Screenshots for ${escapeHtml(game.title)}">
          <div class="carousel__viewport">
            ${slides}
          </div>
          <p class="carousel__caption" aria-live="polite">${escapeHtml(screenshotCaption(items[0]))}</p>
          <div class="carousel__controls">
            <button class="carousel__nav" type="button" data-carousel-prev aria-label="Previous screenshot" ${items.length < 2 ? 'disabled' : ''}>←</button>
            <div class="carousel__dots" role="group" aria-label="Choose a screenshot">${dots}</div>
            <span class="carousel__count" aria-live="polite">1 / ${items.length}</span>
            <button class="carousel__nav" type="button" data-carousel-next aria-label="Next screenshot" ${items.length < 2 ? 'disabled' : ''}>→</button>
          </div>
        </div>
        <div class="game-modal__summary">
          <p class="legal__eyebrow">3D game · ${escapeHtml(game.genre)}</p>
          <h2 id="${titleId}">${escapeHtml(game.title)}</h2>
          <p class="game-modal__tagline">${escapeHtml(game.tagline)}</p>
          <div class="game-modal__badges">
            <span class="badge badge--3d">3D</span>
          ${ageBadgeMarkup(game)}
            <span class="badge">${escapeHtml(game.runtime)}</span>
            <span class="badge ${status.className}">${escapeHtml(status.label)}</span>
          </div>
          <div class="game-modal__actions">
            ${playAction}
            ${repoAction}
          </div>
          ${ratingMarkup(game)}
        </div>
      </div>
      <div class="game-modal__details">
        <h3>Full specifications</h3>
        <dl class="spec-list">
          <div><dt>Genre</dt><dd>${escapeHtml(game.genre)}</dd></div>
          <div><dt>Runtime</dt><dd>${escapeHtml(game.runtime)}</dd></div>
          <div><dt>3D engine</dt><dd>${escapeHtml(game.engine)}</dd></div>
          <div><dt>Hardware</dt><dd>${escapeHtml(game.hardware)}</dd></div>
          <div><dt>AI model / pipeline</dt><dd>${escapeHtml(game.ai_model)}</dd></div>
          <div><dt>License</dt><dd>${escapeHtml(game.license)}</dd></div>
          ${game.age_rating ? `<div><dt>Age guidance</dt><dd>${escapeHtml(game.age_rating)} (editorial, not an official rating)</dd></div>` : ''}
          ${game.cost ? `<div><dt>Cost</dt><dd>${escapeHtml(game.cost)} game / demo</dd></div>` : ''}
          <div><dt>Verification</dt><dd>${escapeHtml(status.label)}</dd></div>
          <div><dt>Added</dt><dd>${escapeHtml(formatDate(game.added_date))}</dd></div>
          <div><dt>Dimension</dt><dd>${escapeHtml(game.dimension)}</dd></div>
        </dl>
        <p class="game-modal__notes"><strong>Controls:</strong> ${escapeHtml(game.controls)}</p>
        <p class="game-modal__notes"><strong>License &amp; free-play notes:</strong> ${escapeHtml(game.notes)}</p>
        <p class="game-modal__notes"><strong>Imagery:</strong> <a href="assets/screenshots/ATTRIBUTION.md" target="_blank" rel="noopener noreferrer">Sources and license notices</a>.</p>
        ${repoUrl ? `<div class="repo-box">
          <span class="visually-hidden">Repository URL</span>
          <code class="repo-box__url" title="${escapeHtml(repoUrl)}">${escapeHtml(repoUrl)}</code>
          <button class="btn btn--copy" type="button" data-copy="${escapeHtml(repoUrl)}">Copy repo URL</button>
        </div>` : ''}
      </div>`;

    carousel = { items, index: 0 };
    attachImageFallbacks(els.gameModalBody);
    updateCarousel();
  }

  function updateCarousel() {
    if (!carousel || !els.modalGame) return;
    const slides = els.modalGame.querySelectorAll('[data-slide]');
    slides.forEach((slide, index) => {
      slide.hidden = index !== carousel.index;
    });
    const caption = els.modalGame.querySelector('.carousel__caption');
    const item = carousel.items[carousel.index];
    if (caption && item) caption.textContent = screenshotCaption(item);
    const count = els.modalGame.querySelector('.carousel__count');
    if (count) count.textContent = `${carousel.index + 1} / ${carousel.items.length}`;
    els.modalGame.querySelectorAll('[data-carousel-dot]').forEach((dot, index) => {
      if (index === carousel.index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function showSlide(index) {
    if (!carousel || carousel.items.length < 2) return;
    const length = carousel.items.length;
    carousel.index = ((index % length) + length) % length;
    updateCarousel();
  }

  function openGameModal(id, trigger, updateHash = true) {
    const game = state.games.find((entry) => entry.id === id);
    if (!game) return false;
    stopAllCardPreviews(true);
    renderGameModal(game);
    openModal('modalGame', trigger);
    if (updateHash) {
      const nextHash = `#game=${encodeURIComponent(game.id)}`;
      if (window.location.hash !== nextHash) {
        try {
          window.history.pushState({ game: game.id }, '', nextHash);
        } catch (error) {
          // The modal still works when a local file preview disallows history changes.
        }
      }
    }
    return true;
  }

  /* --------------------------------------------------------------------------
     Modal accessibility and global interactions
     -------------------------------------------------------------------------- */

  function openModal(id, trigger) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (activeModal && activeModal !== modal) closeModal(activeModal, true);
    lastTrigger = trigger || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const focusTarget = modal.querySelector('.modal__close') || modal.querySelector('button, a[href]');
    if (focusTarget) window.requestAnimationFrame(() => focusTarget.focus());
  }

  function closeModal(modal = activeModal, updateHash = true) {
    if (!modal) return;
    const wasActive = activeModal === modal;
    modal.hidden = true;
    if (wasActive) activeModal = null;
    if (!activeModal) document.body.classList.remove('modal-open');
    if (modal.id === 'modalGame') {
      carousel = null;
      if (updateHash && window.location.hash.startsWith('#game=')) {
        try {
          window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
        } catch (error) {
          // Keep the current URL if history is unavailable in a local preview.
        }
      }
    }
    if (wasActive && lastTrigger && lastTrigger.isConnected) {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function isTypingTarget(target) {
    return Boolean(target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]'));
  }

  function trapFocus(event, modal) {
    const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleGlobalKeydown(event) {
    if (event.key === '/' && !activeModal && !isTypingTarget(event.target) && els.search) {
      event.preventDefault();
      els.search.focus();
      return;
    }
    if (event.key === 'Escape' && activeModal) {
      event.preventDefault();
      closeModal();
      return;
    }
    if (activeModal && activeModal.id === 'modalGame' && !isTypingTarget(event.target)) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(carousel ? carousel.index - 1 : 0);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(carousel ? carousel.index + 1 : 0);
      }
    }
    if (event.key === 'Tab' && activeModal) trapFocus(event, activeModal);
  }

  function handleDocumentClick(event) {
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!target) return;

    const rateTrigger = target.closest('[data-rate]');
    if (rateTrigger) {
      event.preventDefault();
      setRating(rateTrigger.dataset.ratingGame, Number(rateTrigger.dataset.rate));
      return;
    }
    const clearRatingTrigger = target.closest('[data-clear-rating]');
    if (clearRatingTrigger) {
      event.preventDefault();
      clearRating(clearRatingTrigger.dataset.clearRating);
      return;
    }

    const gameTrigger = target.closest('[data-game-open]');
    if (gameTrigger) {
      event.preventDefault();
      openGameModal(gameTrigger.dataset.gameOpen, gameTrigger);
      return;
    }

    const opener = target.closest('[data-modal-open]');
    if (opener) {
      const modal = document.getElementById(opener.dataset.modalOpen);
      if (modal) {
        event.preventDefault();
        openModal(modal.id, opener);
        return;
      }
    }

    const closer = target.closest('[data-modal-close]');
    if (closer) {
      event.preventDefault();
      closeModal(closer.closest('.modal'));
      return;
    }

    const clearTrigger = target.closest('[data-clear-filter]');
    if (clearTrigger) {
      event.preventDefault();
      clearFilter(clearTrigger.dataset.clearFilter);
      return;
    }

    const copyTrigger = target.closest('[data-copy]');
    if (copyTrigger) {
      event.preventDefault();
      copyText(copyTrigger.dataset.copy, copyTrigger);
      return;
    }

    if (target.closest('[data-carousel-prev]')) {
      event.preventDefault();
      showSlide(carousel ? carousel.index - 1 : 0);
      return;
    }
    if (target.closest('[data-carousel-next]')) {
      event.preventDefault();
      showSlide(carousel ? carousel.index + 1 : 0);
      return;
    }
    const dot = target.closest('[data-carousel-dot]');
    if (dot) {
      event.preventDefault();
      showSlide(Number(dot.dataset.carouselDot));
    }
  }

  /* --------------------------------------------------------------------------
     Clipboard support with a local legacy fallback
     -------------------------------------------------------------------------- */

  function legacyCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    try {
      textarea.select();
      return typeof document.execCommand === 'function' && document.execCommand('copy');
    } catch (error) {
      return false;
    } finally {
      textarea.remove();
    }
  }

  async function copyText(text, button) {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        copied = legacyCopy(text);
      }
    } catch (error) {
      copied = legacyCopy(text);
    }
    const originalLabel = button.textContent;
    button.textContent = copied ? 'Copied' : 'Copy manually';
    if (!copied) window.prompt('Copy this value:', text);
    window.setTimeout(() => {
      button.textContent = originalLabel;
    }, 1600);
  }

  /* --------------------------------------------------------------------------
     Donation dialog. Empty configuration is handled honestly, never with a
     fabricated wallet address.
     -------------------------------------------------------------------------- */

  function renderDonationOptions() {
    const list = document.getElementById('donateList');
    if (!list) return;
    list.innerHTML = Object.entries(SITE.donation).map(([network, address]) => {
      const configured = typeof address === 'string' && address.trim().length > 0;
      const action = configured
        ? `<button class="btn btn--copy" type="button" data-copy="${escapeHtml(address)}">Copy ${escapeHtml(network)}</button>`
        : `<a class="btn btn--copy" href="mailto:${SITE.contact}?subject=${encodeURIComponent(`Donation inquiry: ${network}`)}">Email inquiry</a>`;
      return `<li>
        <span class="donate__network">${escapeHtml(network)}</span>
        <span class="donate__address">${configured ? escapeHtml(address) : 'Address not published'}</span>
        ${action}
      </li>`;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     Shareable filter query and #game=<id> state
     -------------------------------------------------------------------------- */

  function syncControls() {
    if (els.search) els.search.value = state.query;
    FACET_KEYS.forEach((key) => {
      const select = els.facets[key];
      if (!select) return;
      select.value = state[key];
      if (select.value !== state[key]) state[key] = '';
    });
    if (els.sort) {
      els.sort.value = state.sort;
      if (els.sort.value !== state.sort) state.sort = 'newest';
    }
  }

  function readUrlState() {
    const params = new URLSearchParams(window.location.search);
    state.query = params.get('q') || params.get('search') || '';
    FACET_KEYS.forEach((key) => {
      state[key] = params.get(key) || '';
    });
    const requestedSort = params.get('sort');
    state.sort = SORT_OPTIONS.includes(requestedSort) ? requestedSort : 'newest';
    syncControls();
  }

  function syncUrl() {
    const params = new URLSearchParams(window.location.search);
    ['q', 'search', ...FACET_KEYS, 'sort'].forEach((key) => params.delete(key));
    if (state.query.trim()) params.set('q', state.query.trim());
    FACET_KEYS.forEach((key) => {
      if (state[key]) params.set(key, state[key]);
    });
    if (state.sort !== 'newest') params.set('sort', state.sort);
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
    try {
      window.history.replaceState(null, '', nextUrl);
    } catch (error) {
      // Filtering still works when a local file preview disallows history changes.
    }
  }

  function clearFilter(key) {
    if (key === 'query') state.query = '';
    else if (key === 'sort') state.sort = 'newest';
    else if (FACET_KEYS.includes(key)) state[key] = '';
    syncControls();
    renderCatalog();
    syncUrl();
  }

  function resetFilters() {
    state.query = '';
    FACET_KEYS.forEach((key) => { state[key] = ''; });
    state.sort = 'newest';
    syncControls();
    renderCatalog();
    syncUrl();
    if (els.search) els.search.focus();
  }

  function syncFromLocation() {
    readUrlState();
    renderCatalog();
    const match = window.location.hash.match(/^#game=(.+)$/);
    if (match && state.games.length) {
      let id = match[1];
      try {
        id = decodeURIComponent(id);
      } catch (error) {
        // Use the raw hash value if it contains a malformed escape sequence.
      }
      if (state.games.some((game) => game.id === id)) {
        openGameModal(id, null, false);
      } else if (activeModal && activeModal.id === 'modalGame') {
        closeModal(activeModal, false);
      }
    } else if (activeModal && activeModal.id === 'modalGame') {
      closeModal(activeModal, false);
    }
  }

  function bindCatalogEvents() {
    const facetForm = document.getElementById('facetForm');
    if (facetForm) {
      facetForm.addEventListener('submit', (event) => event.preventDefault());
    }
    if (els.search) {
      els.search.addEventListener('input', (event) => {
        state.query = event.target.value;
        renderCatalog();
        syncUrl();
      });
    }
    FACET_KEYS.forEach((key) => {
      const select = els.facets[key];
      if (!select) return;
      select.addEventListener('change', (event) => {
        state[key] = event.target.value;
        renderCatalog();
        syncUrl();
      });
    });
    if (els.sort) {
      els.sort.addEventListener('change', (event) => {
        state.sort = event.target.value;
        renderCatalog();
        syncUrl();
      });
    }
    [els.resetBtn, els.emptyResetBtn].forEach((button) => {
      if (button) button.addEventListener('click', resetFilters);
    });
  }

  /* --------------------------------------------------------------------------
     Dynamic JSON-LD: ItemList containing VideoGame entities
     -------------------------------------------------------------------------- */

  function injectStructuredData() {
    const previous = document.getElementById('jsonld-itemlist');
    if (previous) previous.remove();
    let baseUrl = window.location.href;
    try {
      const canonical = document.querySelector('link[rel="canonical"]');
      baseUrl = new URL('./', canonical ? canonical.href : window.location.href).href;
    } catch (error) {
      // The current page URL is a valid fallback for structured-data generation.
    }

    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'NoStudio3D 3D AI game catalog',
      numberOfItems: state.games.length,
      itemListElement: state.games.map((game, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'VideoGame',
          '@id': new URL(`#game=${encodeURIComponent(game.id)}`, baseUrl).href,
          name: game.title,
          description: game.tagline,
          url: safeExternalUrl(game.play_url) || safeExternalUrl(game.repo_url),
          genre: game.genre,
          gamePlatform: [game.engine, game.runtime].filter(Boolean),
          applicationCategory: 'Game',
          inLanguage: 'en',
          ...(game.status === 'verified' && safeExternalUrl(game.play_url) ? { isAccessibleForFree: true } : {})
        }
      }))
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'jsonld-itemlist';
    script.textContent = JSON.stringify(itemList).replace(/</g, '\\u003c');
    document.head.appendChild(script);
  }

  /* --------------------------------------------------------------------------
     Initialization
     -------------------------------------------------------------------------- */

  function cacheElements() {
    els.grid = document.getElementById('gameGrid');
    els.search = document.getElementById('searchInput');
    els.facets = {
      genre: document.getElementById('fGenre'),
      runtime: document.getElementById('fRuntime'),
      engine: document.getElementById('fEngine'),
      hardware: document.getElementById('fHardware'),
      ai: document.getElementById('fAi')
    };
    els.sort = document.getElementById('fSort');
    els.resultCount = document.getElementById('resultCount');
    els.activeChips = document.getElementById('activeChips');
    els.emptyState = document.getElementById('emptyState');
    els.emptyResetBtn = document.getElementById('emptyResetBtn');
    els.resetBtn = document.getElementById('resetBtn');
    els.modalGame = document.getElementById('modalGame');
    els.gameModalBody = document.getElementById('gameModalBody');
    els.statGames = document.getElementById('statGames');
    els.statEngines = document.getElementById('statEngines');
    els.weekly = document.getElementById('weeklyFeature');
    els.weeklyBody = document.getElementById('weeklyFeatureBody');
    els.modsGrid = document.getElementById('modsGrid');
  }

  function updateYear() {
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function renderMods() {
    if (!els.modsGrid) return;
    els.modsGrid.innerHTML = '';
    AI_MODS.forEach((mod) => {
      const url = safeExternalUrl(mod.download_url);
      if (!url) return;
      const card = document.createElement('article');
      card.className = 'game-card mod-card';
      card.dataset.modId = mod.id;
      card.innerHTML = `
        <div class="card__body">
          <p class="legal__eyebrow">AI mod · base game required</p>
          <h3 class="card__title">${escapeHtml(mod.title)}</h3>
          <p class="card__tagline"><strong>${escapeHtml(mod.ai_function)}</strong></p>
          <p class="mod-card__text">${escapeHtml(mod.description)}</p>
          <ul class="spec-chips" aria-label="Mod specifications">
            <li class="spec-chip spec-chip--engine">Base game: ${escapeHtml(mod.base_game)}</li>
            <li class="spec-chip">Cost: ${escapeHtml(mod.cost)}</li>
            <li class="spec-chip" title="${escapeHtml(mod.license)}">License: ${escapeHtml(mod.license)}</li>
          </ul>
          <p class="mod-card__req"><strong>Requirements:</strong> ${escapeHtml(mod.requirements)}</p>
          <div class="card__actions">
            <a class="btn btn--play" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="Download ${escapeHtml(mod.title)} (opens in a new tab)">DOWNLOAD MOD <span aria-hidden="true">↗</span></a>
          </div>
        </div>`;
      els.modsGrid.appendChild(card);
    });
  }

  function init() {
    cacheElements();
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleGlobalKeydown);
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('storage', (event) => {
      if (event.key !== RATING_STORAGE_KEY) return;
      state.ratings = loadRatings();
      updateRatingUi();
    });
    updateYear();
    renderDonationOptions();
    renderMods();
    prepareAdSlots();
    if (!els.grid) return;
    bindCatalogEvents();
    loadGames();
  }

  // Pure helpers are available for zero-dependency smoke tests in Node or a
  // browser console; the catalog itself remains entirely data/games.json driven.
  globalThis.NoStudio3D = Object.freeze({
    filterGames, sortGames, getStatusInfo, normalizeRating, getWeekStart, getWeekKey, getWeeklyGame, AI_MODS
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
