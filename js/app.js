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
    verified: { labelKey: 'statusVerified', className: 'badge--verified' },
    'repo-only': { labelKey: 'statusRepo', className: 'badge--repo' },
    'verify-build': { labelKey: 'statusVerify', className: 'badge--verify' }
  });

  /* Bilingual UI: English is the default, German is selectable and stored
     locally only (nostudio3d:lang:v1). Catalog content itself carries
     optional *_de fields in data/games.json (tagline/notes/controls). */
  const LANG_STORAGE_KEY = 'nostudio3d:lang:v1';
  const I18N = {
  "en": {
    "statusVerified": "Verified Playable",
    "statusRepo": "Source / Local Build",
    "statusVerify": "Verify Build Link",
    "statusCatalogEntry": "Catalog Entry",
    "ageTitle": "Editorial age guidance, not an official rating",
    "ageBadge": "Age {rating}",
    "yourRating": "Your rating: {n}/5",
    "notRatedLocally": "Not rated locally",
    "yourRatingHeading": "Your rating",
    "notRated": "Not rated",
    "rateGroupAria": "Rate {title} from 1 to 5 in this browser",
    "rateStarAria": "Rate {title} {value} out of 5",
    "ratingSavedLocally": "Saved only in this browser",
    "clearRating": "Clear",
    "illusPreview": "Illustrated 3D preview",
    "fbHeader": "NOSTUDIO3D / 3D PREVIEW",
    "fbNotLoaded": "ILLUSTRATED PREVIEW · SCREENSHOT NOT LOADED",
    "fbNoShot": "ILLUSTRATED PREVIEW · NO SCREENSHOT BUNDLED",
    "srcLive": "Local live capture",
    "srcLocalCapture": "Local capture",
    "srcPress": "Press screenshot",
    "srcRepository": "Repository",
    "srcIllustration": "Illustration",
    "kindGameplay": "Gameplay",
    "kindMenu": "Menu",
    "kindScene": "Scene preview",
    "kindMap": "Map",
    "kindComparison": "Comparison",
    "kindChart": "Chart",
    "kindArtwork": "Artwork",
    "previewAltFallback": "3D game preview",
    "playNow": "PLAY NOW",
    "play": "PLAY",
    "playAria": "Play {title}",
    "viewBuild": "VIEW BUILD",
    "openBuildLink": "OPEN BUILD LINK",
    "playBuildRequired": "PLAY · BUILD REQUIRED",
    "playBuild": "PLAY · BUILD",
    "noPlayUrlTitle": "No hosted play URL — open the repository for build instructions",
    "openRepoAria": "Open {title} repository",
    "hoverCycle": "Hover to cycle previews · open for gallery",
    "openGallery": "Open for gallery",
    "specsAria": "Game specifications",
    "chipEngine": "Engine",
    "chipHardware": "Hardware",
    "chipLicense": "License",
    "chipAi": "AI",
    "btnSpecs": "SCREENSHOTS & SPECS",
    "specsForAria": "Screenshots and specifications for {title}",
    "resultCount": "Showing <strong>{shown}</strong> of {total} 3D catalog entries",
    "weeklyEyebrow": "Weekly spotlight",
    "btnDetails": "DETAILS & RATING",
    "weeklyNote": "A deterministic catalog pick for this UTC week. It changes when the week or catalog changes; no account or server is involved.",
    "chipSearch": "Search",
    "chipGenre": "Genre",
    "chipRuntime": "Runtime",
    "chipAiPipeline": "AI pipeline",
    "chipSortAz": "Sort: A–Z",
    "chipSortEngine": "Sort: Engine",
    "chipSortHardware": "Sort: Hardware-Friendly",
    "chipRemoveAria": "Remove {label} filter",
    "allPipelines": "All pipelines",
    "catalogUnavailable": "Catalog unavailable",
    "catalogUnavailableText": "The static data file could not be loaded. Check that <a href=\"data/games.json\">data/games.json</a> is deployed beside this page.",
    "dotAria": "Screenshot {n}: {caption}",
    "preview3d": "3D preview",
    "btnOpenRepo": "OPEN REPOSITORY",
    "screenshotsForAria": "Screenshots for {title}",
    "prevShot": "Previous screenshot",
    "nextShot": "Next screenshot",
    "chooseShot": "Choose a screenshot",
    "modalEyebrow": "3D game",
    "fullSpecs": "Full specifications",
    "specGenre": "Genre",
    "specRuntime": "Runtime",
    "specEngine": "3D engine",
    "specHardware": "Hardware",
    "specAi": "AI model / pipeline",
    "specLicense": "License",
    "specAge": "Age guidance",
    "ageEditorial": "editorial, not an official rating",
    "specCost": "Cost",
    "costSuffix": "game / demo",
    "specVerification": "Verification",
    "specAdded": "Added",
    "specDimension": "Dimension",
    "controlsLabel": "Controls",
    "notesLabel": "License & free-play notes",
    "imageryLabel": "Imagery",
    "imageryLink": "Sources and license notices",
    "repoUrlLabel": "Repository URL",
    "copyRepoUrl": "Copy repo URL",
    "copied": "Copied",
    "copyManually": "Copy manually",
    "copyPrompt": "Copy this value:",
    "copyNetwork": "Copy {network}",
    "emailInquiry": "Email inquiry",
    "addrNotPublished": "Address not published",
    "donationSubject": "Donation inquiry: {network}",
    "modEyebrow": "AI mod · base game required",
    "modSpecsAria": "Mod specifications",
    "modBaseGame": "Base game",
    "modCost": "Cost",
    "modLicense": "License",
    "modRequirements": "Requirements",
    "btnDownloadMod": "DOWNLOAD MOD",
    "downloadAria": "Download {title} (opens in a new tab)",
    "docTitle": "NoStudio3D — Free Playable 3D AI Games from GitHub",
    "metaDesc": "NoStudio3D is a free, static catalog of playable 3D games and clearly labeled source/build projects built with AI — Unreal Engine, Unity, Godot, Three.js, Babylon.js, PlayCanvas, Bevy and more. Zero studios. Zero publishers.",
    "skipLink": "Skip to game catalog",
    "brandAria": "NoStudio3D — home",
    "searchLabel": "Search games",
    "searchPh": "Search title, tagline, engine, AI model, tags…",
    "navMods": "AI Mods",
    "navSubmit": "Submit / Add Game Note",
    "navDonate": "Donate",
    "donateAria": "Donate to NoStudio3D",
    "filterAria": "Filter games",
    "facetGenre": "Genre",
    "facetRuntime": "Runtime",
    "facetEngine": "3D Engine",
    "facetHardware": "Hardware Tier",
    "facetAi": "AI Model / Pipeline",
    "facetSort": "Sort",
    "optAllGenres": "All genres",
    "optAllRuntimes": "All runtimes",
    "optAllEngines": "All engines",
    "optAllHardware": "All hardware",
    "sortNewest": "Newest",
    "sortAz": "A–Z",
    "sortEngine": "Engine",
    "sortHardware": "Hardware-Friendly",
    "resetBtn": "Reset",
    "adAria": "Advertisement",
    "heroEyebrow": "Curated catalog · 100% static · zero backend",
    "heroTitle": "Free 3D AI-Built Games.<br><span class=\"hero__title-accent\">Zero Studios. Zero Publishers.</span>",
    "heroSub": "Every entry below is a real <strong>3D</strong> game project or build generated with AI tooling — hand-filtered and linked by a human. Since the strict re-focus, only <strong>realistic-looking, free games and demos with 16+ guidance</strong> are listed: no colorful kids games, no voxel sandboxes, no party racers. Hosted PLAY links and local build requirements are shown clearly, and a separate section below collects <a href=\"#aiMods\">AI mods for existing games</a>. The catalog itself needs no accounts or tracking and has no build step; external games have their own terms.",
    "statGamesLabel": "games cataloged",
    "statEnginesLabel": "3D engines",
    "statFreeLabel": "free games & demos",
    "weeklyAria": "Weekly spotlight",
    "catalogNote": "PLAY opens author-documented hosted builds; Source / Local Build and Verify Build Link entries open repository, site, release, or build instructions instead. External availability is not guaranteed. Images are labeled as repository captures, local live captures, menus, maps, charts, or illustrations. Ratings are private to this browser.",
    "emptyTitle": "No games match those filters",
    "emptyText": "Try a different search term or clear a facet.",
    "emptyReset": "Reset all filters",
    "noscriptNote": "NoStudio3D renders its catalog with vanilla JavaScript. <a href=\"data/games.json\">View the raw catalog data (JSON)</a>.",
    "modsEyebrow": "AI mods · for existing games",
    "modsTitle": "Talk to the game. Literally.",
    "modsIntro": "Free mods that give commercial games AI-driven NPC dialogue — speak to anyone and hear a generated reply in character. Every mod below was checked against its public project page. The <strong>mod download is free</strong>, but the <strong>base game is required</strong> (usually paid), a Nexus account may be needed, and optional cloud AI services can cost money — each card says so. These are unofficial fan projects: modding is at your own risk, and online play can get you banned.",
    "modsNoscript": "The AI-mod cards need JavaScript. Project pages: <a href=\"https://github.com/art-from-the-machine/Mantella\">Mantella (GitHub)</a> · <a href=\"https://www.nexusmods.com/cyberpunk2077/mods/37732\">AI NPC for Cyberpunk 2077 (Nexus)</a> · <a href=\"https://modrinth.com/mod/just-ai-villagers\">Just AI Villagers (Modrinth)</a>.",
    "footerBrandBy": "Free 3D AI-Built Games. Zero Studios. Zero Publishers.",
    "footerContactLead": "Curated by",
    "footerNavAria": "Legal and more",
    "footerDisclaimer": "Disclaimer",
    "footerTerms": "Terms of Service",
    "footerPrivacy": "Privacy Policy",
    "footerSubmit": "Submit a game",
    "footerDonate": "Donate (BTC · SOL · ETH)",
    "footerNote": "Static catalog — no accounts, no mandatory cookies, no KYC. Games are hosted by their authors on external platforms; see the <a href=\"disclaimer.html\" data-modal-open=\"modalDisclaimer\">disclaimer</a>.",
    "footerRights": "Content rights remain with each game's author.",
    "closeGameAria": "Close game details",
    "closeDisclaimerAria": "Close disclaimer",
    "closeTermsAria": "Close terms of service",
    "closePrivacyAria": "Close privacy policy",
    "closeDonateAria": "Close donation dialog",
    "closeSubmitAria": "Close submission info",
    "legalEyebrow": "Legal · Summary",
    "disclaimerTitle": "Disclaimer",
    "disclaimerP1": "All games listed on NoStudio3D are created and hosted by third parties. AndrexTheDev (Green-Grid Studios) does <strong>not</strong> guarantee the uptime, performance, safety, legality or AI copyright/licensing accuracy of any external repository, build or link.",
    "disclaimerP2": "Catalog entries are provided for discovery and convenience only. You are responsible for what you download, run or play, and for complying with each author's license. Play at your own risk.",
    "disclaimerP3": "Found a broken, unsafe or mis-licensed entry? Report it to <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a>.",
    "disclaimerBtn": "Read the full disclaimer page →",
    "termsTitle": "Terms of Service",
    "termsP1": "By using NoStudio3D you agree to use it lawfully and to accept that the catalog is provided <strong>“as is”, without warranty of any kind</strong>. You are responsible for every external link you follow and every file you run from a listed repository.",
    "termsP2": "Scraping, hotlinking assets, misrepresenting affiliation, or submitting unlawful content is not acceptable. We may remove or amend entries at any time.",
    "termsP3": "Copyright or DMCA/removal requests: <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a>.",
    "termsBtn": "Read the full Terms of Service →",
    "privacyTitle": "Privacy Policy",
    "privacyP1": "NoStudio3D is a static site: <strong>no accounts, no sign-up, no KYC, no mandatory cookies</strong>. The hosting provider (for example Cloudflare Pages) may log standard server logs (IP address, request path, user agent) for operation and security.",
    "privacyP2": "Your 1–5 star ratings are stored only in this browser’s <code>localStorage</code> under <code>nostudio3d:ratings:v1</code>. They are not sent to NoStudio3D or included in the catalog’s structured data. Use a rating’s Clear button or clear this site’s browser storage to remove them.",
    "privacyP3": "Third-party game hosts, repositories and ad networks have their own privacy policies and may set their own cookies once you leave this site. We do not sell personal data.",
    "privacyP4": "Data questions or deletion requests: <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a>.",
    "privacyBtn": "Read the full Privacy Policy →",
    "donateEyebrow": "Support the catalog",
    "donateTitle": "Donate",
    "donateIntro": "NoStudio3D is free and has no ads requirement. If you want to help keep the catalog online, the available donation options are shown below.",
    "donateFine": "Addresses are operator-controlled in <code>js/app.js</code> (<code>SITE.donation</code>). Always verify the address on this domain before sending.",
    "submitEyebrow": "Add a game",
    "submitTitle": "Submit / Add Game Note",
    "submitP1": "NoStudio3D is a hand-curated, zero-backend catalog: there is no upload form. To suggest a game, send the details below to <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a> (subject: <em>Game submission</em>) or open an issue on the catalog repository.",
    "submitLi1": "Game title and a one-line tagline",
    "submitLi2": "Play URL and GitHub repository URL",
    "submitLi3": "Genre, runtime, 3D engine and hardware tier",
    "submitLi4": "AI model / pipeline used to build it",
    "submitLi5": "License and free-to-play notes",
    "submitLi6": "Controls and 2–3 screenshot ideas",
    "submitNote": "<strong>Strict scope:</strong> 3D games only. 2D-only games, prompt lists, asset packs and non-playable stubs are not listed.",
    "manEyebrow": "⚑ The Manifesto",
    "manTitle": "Nobody needs a studio to build a world anymore.<br><span class=\"manifesto__accent\">The gate is open. Sail.</span>",
    "manP1": "For fifty years, games lived behind walls: mega-studios, mega-budgets, and gatekeepers deciding who was allowed to dream in 3D. That era is finished.",
    "manP2": "Today, one person with a frontier AI agent can ship a photorealistic world before breakfast — no publisher, no permission slip, no six-figure budget. The tools escaped the castle.",
    "manP3": "NoStudio3D is the harbor where these outlaw worlds dock: free, hand-checked, playable now. The old studios had their century. This one belongs to everyone with a keyboard.",
    "manChip1": "One person · one agent · one world",
    "manChip2": "Free to play — no permission needed",
    "manChip3": "The big-studio era is over"
  },
  "de": {
    "statusVerified": "Verifiziert spielbar",
    "statusRepo": "Quelle / Lokaler Build",
    "statusVerify": "Build-Link prüfen",
    "statusCatalogEntry": "Katalog-Eintrag",
    "ageTitle": "Redaktionelle Altersempfehlung, keine offizielle Bewertung",
    "ageBadge": "{rating}",
    "yourRating": "Deine Wertung: {n}/5",
    "notRatedLocally": "Lokal nicht gewertet",
    "yourRatingHeading": "Deine Wertung",
    "notRated": "Nicht gewertet",
    "rateGroupAria": "{title} von 1 bis 5 in diesem Browser werten",
    "rateStarAria": "{title} mit {value} von 5 werten",
    "ratingSavedLocally": "Nur in diesem Browser gespeichert",
    "clearRating": "Zurücksetzen",
    "illusPreview": "Illustrierte 3D-Vorschau",
    "fbHeader": "NOSTUDIO3D / 3D-VORSCHAU",
    "fbNotLoaded": "ILLUSTRIERTE VORSCHAU · SCREENSHOT NICHT GELADEN",
    "fbNoShot": "ILLUSTRIERTE VORSCHAU · KEIN SCREENSHOT IM KATALOG",
    "srcLive": "Lokale Live-Aufnahme",
    "srcLocalCapture": "Lokale Aufnahme",
    "srcPress": "Presse-Screenshot",
    "srcRepository": "Repository",
    "srcIllustration": "Illustration",
    "kindGameplay": "Gameplay",
    "kindMenu": "Menü",
    "kindScene": "Szenen-Vorschau",
    "kindMap": "Karte",
    "kindComparison": "Vergleich",
    "kindChart": "Diagramm",
    "kindArtwork": "Artwork",
    "previewAltFallback": "3D-Spielvorschau",
    "playNow": "JETZT SPIELEN",
    "play": "SPIELEN",
    "playAria": "{title} spielen",
    "viewBuild": "BUILD ANSEHEN",
    "openBuildLink": "BUILD-LINK ÖFFNEN",
    "playBuildRequired": "SPIELEN · BUILD NÖTIG",
    "playBuild": "SPIELEN · BUILD",
    "noPlayUrlTitle": "Keine gehostete Spiel-URL — Repository für Build-Anleitung öffnen",
    "openRepoAria": "Repository von {title} öffnen",
    "hoverCycle": "Darüberfahren zum Blättern · öffnen für Galerie",
    "openGallery": "Für Galerie öffnen",
    "specsAria": "Spiel-Spezifikationen",
    "chipEngine": "Engine",
    "chipHardware": "Hardware",
    "chipLicense": "Lizenz",
    "chipAi": "KI",
    "btnSpecs": "SCREENSHOTS & DATEN",
    "specsForAria": "Screenshots und Spezifikationen zu {title}",
    "resultCount": "<strong>{shown}</strong> von {total} 3D-Katalogeinträgen werden gezeigt",
    "weeklyEyebrow": "Highlight der Woche",
    "btnDetails": "DETAILS & WERTUNG",
    "weeklyNote": "Ein deterministischer Katalog-Tipp für diese UTC-Woche. Er wechselt mit Woche oder Katalog; kein Account, kein Server nötig.",
    "chipSearch": "Suche",
    "chipGenre": "Genre",
    "chipRuntime": "Laufzeit",
    "chipAiPipeline": "KI-Pipeline",
    "chipSortAz": "Sortierung: A–Z",
    "chipSortEngine": "Sortierung: Engine",
    "chipSortHardware": "Sortierung: Hardware-freundlich",
    "chipRemoveAria": "Filter „{label}“ entfernen",
    "allPipelines": "Alle Pipelines",
    "catalogUnavailable": "Katalog nicht verfügbar",
    "catalogUnavailableText": "Die statische Datendatei konnte nicht geladen werden. Prüfe, ob <a href=\"data/games.json\">data/games.json</a> neben dieser Seite liegt.",
    "dotAria": "Screenshot {n}: {caption}",
    "preview3d": "3D-Vorschau",
    "btnOpenRepo": "REPOSITORY ÖFFNEN",
    "screenshotsForAria": "Screenshots zu {title}",
    "prevShot": "Vorheriger Screenshot",
    "nextShot": "Nächster Screenshot",
    "chooseShot": "Screenshot auswählen",
    "modalEyebrow": "3D-Spiel",
    "fullSpecs": "Vollständige Spezifikationen",
    "specGenre": "Genre",
    "specRuntime": "Laufzeit",
    "specEngine": "3D-Engine",
    "specHardware": "Hardware",
    "specAi": "KI-Modell / Pipeline",
    "specLicense": "Lizenz",
    "specAge": "Altersempfehlung",
    "ageEditorial": "redaktionell, keine offizielle Bewertung",
    "specCost": "Kosten",
    "costSuffix": "Spiel / Demo",
    "specVerification": "Verifizierung",
    "specAdded": "Hinzugefügt",
    "specDimension": "Dimension",
    "controlsLabel": "Steuerung",
    "notesLabel": "Lizenz- & Free-to-play-Hinweise",
    "imageryLabel": "Bildmaterial",
    "imageryLink": "Quellen und Lizenzhinweise",
    "repoUrlLabel": "Repository-URL",
    "copyRepoUrl": "Repo-URL kopieren",
    "copied": "Kopiert",
    "copyManually": "Bitte manuell kopieren",
    "copyPrompt": "Wert kopieren:",
    "copyNetwork": "{network} kopieren",
    "emailInquiry": "Per E-Mail anfragen",
    "addrNotPublished": "Adresse nicht veröffentlicht",
    "donationSubject": "Spendenanfrage: {network}",
    "modEyebrow": "KI-Mod · Basisspiel erforderlich",
    "modSpecsAria": "Mod-Spezifikationen",
    "modBaseGame": "Basisspiel",
    "modCost": "Kosten",
    "modLicense": "Lizenz",
    "modRequirements": "Voraussetzungen",
    "btnDownloadMod": "MOD HERUNTERLADEN",
    "downloadAria": "{title} herunterladen (öffnet in neuem Tab)",
    "docTitle": "NoStudio3D — Kostenlos spielbare 3D-KI-Spiele von GitHub",
    "metaDesc": "NoStudio3D ist ein kostenloser, statischer Katalog spielbarer 3D-Spiele und klar gekennzeichneter Source-/Build-Projekte, gebaut mit KI — Unreal Engine, Unity, Godot, Three.js, Babylon.js, PlayCanvas, Bevy und mehr. Null Studios. Null Publisher.",
    "skipLink": "Zum Spielkatalog springen",
    "brandAria": "NoStudio3D — Startseite",
    "searchLabel": "Spiele suchen",
    "searchPh": "Titel, Tagline, Engine, KI-Modell, Tags suchen…",
    "navMods": "KI-Mods",
    "navSubmit": "Spiel einreichen / Hinweis",
    "navDonate": "Spenden",
    "donateAria": "An NoStudio3D spenden",
    "filterAria": "Spiele filtern",
    "facetGenre": "Genre",
    "facetRuntime": "Laufzeit",
    "facetEngine": "3D-Engine",
    "facetHardware": "Hardware-Stufe",
    "facetAi": "KI-Modell / Pipeline",
    "facetSort": "Sortierung",
    "optAllGenres": "Alle Genres",
    "optAllRuntimes": "Alle Laufzeiten",
    "optAllEngines": "Alle Engines",
    "optAllHardware": "Alle Hardware-Stufen",
    "sortNewest": "Neueste",
    "sortAz": "A–Z",
    "sortEngine": "Engine",
    "sortHardware": "Hardware-freundlich",
    "resetBtn": "Zurücksetzen",
    "adAria": "Werbung",
    "heroEyebrow": "Kuratierter Katalog · 100 % statisch · kein Backend",
    "heroTitle": "Kostenlose 3D-Spiele, gebaut mit KI.<br><span class=\"hero__title-accent\">Null Studios. Null Publisher.</span>",
    "heroSub": "Jeder Eintrag unten ist ein echtes <strong>3D</strong>-Spielprojekt oder -Build, erzeugt mit KI-Werkzeugen — von einem Menschen handgefiltert und verlinkt. Seit dem strikten Re-Fokus werden nur <strong>realistisch aussehende, kostenlose Spiele und Demos mit 16+-Empfehlung</strong> gelistet: keine bunten Kinderspiele, keine Voxel-Sandkästen, keine Party-Racer. Gehostete SPIELEN-Links und lokale Build-Anforderungen werden klar angezeigt, und ein eigener Abschnitt unten sammelt <a href=\"#aiMods\">KI-Mods für bestehende Spiele</a>. Der Katalog selbst braucht keine Accounts und kein Tracking und hat keinen Build-Schritt; externe Spiele haben ihre eigenen Bedingungen.",
    "statGamesLabel": "Spiele im Katalog",
    "statEnginesLabel": "3D-Engines",
    "statFreeLabel": "kostenlose Spiele & Demos",
    "weeklyAria": "Highlight der Woche",
    "catalogNote": "SPIELEN öffnet vom Autor dokumentierte gehostete Builds; Einträge mit „Quelle / Lokaler Build“ und „Build-Link prüfen“ öffnen stattdessen Repository, Website, Release oder Build-Anleitung. Externe Verfügbarkeit ist nicht garantiert. Bilder sind als Repository-Aufnahmen, lokale Live-Captures, Menüs, Karten, Diagramme oder Illustrationen gekennzeichnet. Wertungen bleiben privat in diesem Browser.",
    "emptyTitle": "Keine Spiele für diese Filter",
    "emptyText": "Anderen Suchbegriff versuchen oder einen Filter zurücksetzen.",
    "emptyReset": "Alle Filter zurücksetzen",
    "noscriptNote": "NoStudio3D rendert seinen Katalog mit Vanilla-JavaScript. <a href=\"data/games.json\">Rohe Katalogdaten (JSON) ansehen</a>.",
    "modsEyebrow": "KI-Mods · für bestehende Spiele",
    "modsTitle": "Sprich mit dem Spiel. Wörtlich.",
    "modsIntro": "Kostenlose Mods, die kommerziellen Spielen KI-gesteuerte NPC-Dialoge geben — sprich mit jedem und höre eine generierte Antwort in der Rolle. Jeder Mod unten wurde an seiner öffentlichen Projektseite geprüft. Der <strong>Mod-Download ist kostenlos</strong>, aber das <strong>Basisspiel ist erforderlich</strong> (meist kostenpflichtig), ein Nexus-Account kann nötig sein, und optionale Cloud-KI-Dienste können kosten — jede Karte sagt es. Inoffizielle Fan-Projekte: Modden auf eigenes Risiko, Online-Spiel kann zu Bans führen.",
    "modsNoscript": "Die KI-Mod-Karten brauchen JavaScript. Projektseiten: <a href=\"https://github.com/art-from-the-machine/Mantella\">Mantella (GitHub)</a> · <a href=\"https://www.nexusmods.com/cyberpunk2077/mods/37732\">AI NPC for Cyberpunk 2077 (Nexus)</a> · <a href=\"https://modrinth.com/mod/just-ai-villagers\">Just AI Villagers (Modrinth)</a>.",
    "footerBrandBy": "Kostenlose 3D-KI-Spiele. Null Studios. Null Publisher.",
    "footerContactLead": "Kuratiert von",
    "footerNavAria": "Rechtliches und mehr",
    "footerDisclaimer": "Haftungsausschluss",
    "footerTerms": "Nutzungsbedingungen",
    "footerPrivacy": "Datenschutzerklärung",
    "footerSubmit": "Spiel einreichen",
    "footerDonate": "Spenden (BTC · SOL · ETH)",
    "footerNote": "Statischer Katalog — keine Accounts, keine Pflicht-Cookies, kein KYC. Spiele werden von ihren Autoren auf externen Plattformen gehostet; siehe <a href=\"disclaimer.html\" data-modal-open=\"modalDisclaimer\">Haftungsausschluss</a>.",
    "footerRights": "Inhaltsrechte verbleiben bei jedem Spiele-Autor.",
    "closeGameAria": "Spieldetails schließen",
    "closeDisclaimerAria": "Haftungsausschluss schließen",
    "closeTermsAria": "Nutzungsbedingungen schließen",
    "closePrivacyAria": "Datenschutzerklärung schließen",
    "closeDonateAria": "Spendendialog schließen",
    "closeSubmitAria": "Hinweis schließen",
    "legalEyebrow": "Rechtliches · Kurzfassung",
    "disclaimerTitle": "Haftungsausschluss",
    "disclaimerP1": "Alle auf NoStudio3D gelisteten Spiele werden von Dritten erstellt und gehostet. AndrexTheDev (Green-Grid Studios) <strong>garantiert nicht</strong> für Betriebszeit, Leistung, Sicherheit, Rechtmäßigkeit oder die Genauigkeit von KI-Urheberrecht/Lizenzierung externer Repositories, Builds oder Links.",
    "disclaimerP2": "Katalogeinträge dienen nur der Entdeckung und Orientierung. Du bist selbst verantwortlich für alles, was du herunterlädst, ausführst oder spielst, und für die Einhaltung der Lizenz jedes Autors. Spielen auf eigenes Risiko.",
    "disclaimerP3": "Fehlerhaften, unsicheren oder falsch lizenzierten Eintrag gefunden? Melde ihn an <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a>.",
    "disclaimerBtn": "Zur vollständigen Haftungsausschluss-Seite →",
    "termsTitle": "Nutzungsbedingungen",
    "termsP1": "Mit der Nutzung von NoStudio3D stimmst du einer rechtmäßigen Nutzung zu und akzeptierst, dass der Katalog <strong>„wie besehen“, ohne jegliche Gewährleistung</strong> bereitgestellt wird. Du bist für jeden externen Link verantwortlich, dem du folgst, und jede Datei, die du aus einem gelisteten Repository ausführst.",
    "termsP2": "Scraping, Hotlinken von Assets, Vortäuschen einer Zugehörigkeit oder das Einreichen rechtswidriger Inhalte ist nicht akzeptabel. Wir können Einträge jederzeit entfernen oder ändern.",
    "termsP3": "Urheberrechts- oder DMCA-/Entfernungsanfragen: <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a>.",
    "termsBtn": "Zu den vollständigen Nutzungsbedingungen →",
    "privacyTitle": "Datenschutzerklärung",
    "privacyP1": "NoStudio3D ist eine statische Website: <strong>keine Accounts, keine Anmeldung, kein KYC, keine Pflicht-Cookies</strong>. Der Hosting-Anbieter (zum Beispiel Cloudflare Pages) kann Standard-Serverlogs (IP-Adresse, Anfragepfad, User-Agent) für Betrieb und Sicherheit protokollieren.",
    "privacyP2": "Deine 1–5-Sterne-Wertungen werden nur im <code>localStorage</code> dieses Browsers unter <code>nostudio3d:ratings:v1</code> gespeichert. Sie werden weder an NoStudio3D gesendet noch in die strukturierten Daten des Katalogs aufgenommen. Über den Zurücksetzen-Button einer Wertung oder durch Löschen des Browser-Speichers dieser Seite kannst du sie entfernen.",
    "privacyP3": "Drittanbieter-Spiele-Hosts, Repositories und Werbenetzwerke haben eigene Datenschutzrichtlinien und setzen möglicherweise eigene Cookies, sobald du diese Seite verlässt. Wir verkaufen keine personenbezogenen Daten.",
    "privacyP4": "Datenfragen oder Löschanfragen: <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a>.",
    "privacyBtn": "Zur vollständigen Datenschutzerklärung →",
    "donateEyebrow": "Katalog unterstützen",
    "donateTitle": "Spenden",
    "donateIntro": "NoStudio3D ist kostenlos und ohne Werbezwang. Wenn du helfen willst, den Katalog online zu halten, findest du die verfügbaren Spendenoptionen unten.",
    "donateFine": "Adressen werden vom Betreiber in <code>js/app.js</code> (<code>SITE.donation</code>) kontrolliert. Überprüfe die Adresse immer auf dieser Domain, bevor du sendest.",
    "submitEyebrow": "Spiel hinzufügen",
    "submitTitle": "Spiel einreichen / Hinweis",
    "submitP1": "NoStudio3D ist ein von Hand kuratierter Katalog ohne Backend: Es gibt kein Upload-Formular. Um ein Spiel vorzuschlagen, sende die Details unten an <a href=\"mailto:hippie.highho@gmail.com\">hippie.highho@gmail.com</a> (Betreff: <em>Game submission</em>) oder öffne ein Issue im Katalog-Repository.",
    "submitLi1": "Spieltitel und Ein-Zeilen-Tagline",
    "submitLi2": "Spiel-URL und GitHub-Repository-URL",
    "submitLi3": "Genre, Laufzeit, 3D-Engine und Hardware-Stufe",
    "submitLi4": "Verwendetes KI-Modell / Pipeline",
    "submitLi5": "Lizenz- und Free-to-play-Hinweise",
    "submitLi6": "Steuerung und 2–3 Screenshot-Ideen",
    "submitNote": "<strong>Strikter Rahmen:</strong> nur 3D-Spiele. Reine 2D-Spiele, Prompt-Listen, Asset-Pakete und nicht spielbare Stubs werden nicht gelistet.",
    "manEyebrow": "⚑ Das Manifest",
    "manTitle": "Niemand braucht mehr ein Studio, um eine Welt zu bauen.<br><span class=\"manifesto__accent\">Das Tor ist offen. Setzt Segel.</span>",
    "manP1": "Fünfzig Jahre lang lebten Spiele hinter Mauern: Riesenstudios, Riesenbudgets und Torwächter, die entschieden, wer in 3D träumen durfte. Diese Ära ist vorbei.",
    "manP2": "Heute kann eine einzelne Person mit einem Frontier-KI-Agenten vor dem Frühstück eine fotorealistische Welt ausliefern — kein Publisher, kein Erlaubnisschein, kein sechsstelliges Budget. Die Werkzeuge sind aus der Burg ausgebrochen.",
    "manP3": "NoStudio3D ist der Hafen, in dem diese gesetzlosen Welten andocken: kostenlos, von Hand geprüft, sofort spielbar. Die alten Studios hatten ihr Jahrhundert. Dieses gehört allen mit einer Tastatur.",
    "manChip1": "Eine Person · ein Agent · eine Welt",
    "manChip2": "Kostenlos spielbar — keine Erlaubnis nötig",
    "manChip3": "Die Ära der Riesenstudios ist vorbei"
  }
};

  function storedLang() {
    try {
      return window.localStorage.getItem(LANG_STORAGE_KEY) === 'de' ? 'de' : 'en';
    } catch (error) {
      return 'en';
    }
  }

  let currentLang = storedLang();
  let currentModalId = null;
  let catalogFailed = false;

  function t(key, params) {
    const dict = I18N[currentLang] || I18N.en;
    let text = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.en[key] ?? key);
    if (params) {
      Object.entries(params).forEach(([name, value]) => {
        text = text.split(`{${name}}`).join(String(value ?? ''));
      });
    }
    return text;
  }

  function loc(game, field) {
    if (!game) return '';
    const localized = currentLang === 'de' ? game[`${field}_de`] : '';
    return localized || game[field] || '';
  }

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
        game.tagline_de,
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
    const info = STATUS[status] || { labelKey: 'statusCatalogEntry', className: 'badge--repo' };
    return { label: t(info.labelKey), className: info.className };
  }

  // Editorial age guidance (not an official PEGI/USK rating) from data/games.json.
  function ageBadgeMarkup(game) {
    return game && game.age_rating
      ? `<span class="badge badge--age" title="${escapeHtml(t('ageTitle'))}">${escapeHtml(t('ageBadge', { rating: game.age_rating }))}</span>`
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
    return new Intl.DateTimeFormat(currentLang === 'de' ? 'de-DE' : 'en', {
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
    return rating ? t('yourRating', { n: rating }) : t('notRatedLocally');
  }

  function ratingMarkup(game) {
    const current = state.ratings[game.id] || 0;
    const title = escapeHtml(game.title);
    return `<div class="rating" data-rating-game="${escapeHtml(game.id)}">
      <div class="rating__heading"><span>${t('yourRatingHeading')}</span><span class="rating__value" data-rating-value aria-live="polite">${current ? `${current}/5` : t('notRated')}</span></div>
      <div class="rating__stars" role="group" aria-label="${escapeHtml(t('rateGroupAria', { title: game.title }))}">
        ${RATING_VALUES.map((value) => `<button class="rating__star${value <= current ? ' is-active' : ''}" type="button" data-rate="${value}" data-rating-game="${escapeHtml(game.id)}" aria-label="${escapeHtml(t('rateStarAria', { title: game.title, value }))}" aria-pressed="${value === current}">★</button>`).join('')}
      </div>
      <div class="rating__footer"><span>${t('ratingSavedLocally')}</span><button class="rating__clear" type="button" data-clear-rating="${escapeHtml(game.id)}" ${current ? '' : 'hidden'}>${t('clearRating')}</button></div>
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
      if (value) value.textContent = current ? `${current}/5` : t('notRated');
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
    const subtitle = truncate(caption || t('illusPreview'), 72);
    const accessibility = hasImage
      ? 'aria-hidden="true" focusable="false"'
      : `role="img" aria-label="${escapeHtml(altText)}"`;
    const footer = hasImage ? t('fbNotLoaded') : t('fbNoShot');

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
      <text x="64" y="104" fill="#fafafa" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="700" letter-spacing="4">${t('fbHeader')}</text>
      <text x="64" y="340" fill="#fafafa" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="800" letter-spacing="-1">${escapeHtml(title)}</text>
      <text x="64" y="397" fill="#a1a1aa" font-family="Arial, Helvetica, sans-serif" font-size="25">${escapeHtml(subtitle)}</text>
      <text x="64" y="654" fill="#d4d4d8" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="3">${footer}</text>
    </svg>`;
  }

  function screenshotSourceLabel(screenshot) {
    const source = screenshot && screenshot.source;
    const sourceKey = source === 'live' ? 'srcLive'
      : source === 'local capture' ? 'srcLocalCapture'
      : source === 'press screenshot' ? 'srcPress'
      : source === 'repository' ? 'srcRepository' : 'srcIllustration';
    const sourceLabel = t(sourceKey);
    const kinds = {
      gameplay: 'kindGameplay', menu: 'kindMenu', scene: 'kindScene', map: 'kindMap',
      comparison: 'kindComparison', chart: 'kindChart', artwork: 'kindArtwork'
    };
    const kindKey = screenshot && screenshot.kind ? kinds[screenshot.kind] : '';
    const kind = kindKey ? t(kindKey) : '';
    return kind && screenshot.kind !== 'gameplay' ? `${sourceLabel} · ${kind}` : sourceLabel;
  }

  function screenshotCaption(screenshot) {
    const caption = screenshot && screenshot.caption
      ? screenshot.caption
      : t('illusPreview');
    const credit = screenshot && screenshot.credit ? ` · ${screenshot.credit}` : '';
    return `${screenshotSourceLabel(screenshot)} · ${caption}${credit}`;
  }

  function screenshotMarkup(game, screenshot, context, eager = false) {
    const caption = screenshot && screenshot.caption
      ? screenshot.caption
      : t('illusPreview');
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
          fallback.setAttribute('aria-label', image.alt || t('previewAltFallback'));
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
      const label = modal ? t('playNow') : t('play');
      return `<a class="btn btn--play" href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t('playAria', { title: game.title }))}">${label} <span aria-hidden="true">↗</span></a>`;
    }
    if (playUrl) {
      const label = game.runtime === 'Desktop Build' ? t('viewBuild') : t('openBuildLink');
      return `<a class="btn btn--ghost" href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;
    }
    const label = modal ? t('playBuildRequired') : t('playBuild');
    return `<button class="btn btn--play" type="button" disabled title="${escapeHtml(t('noPlayUrlTitle'))}">${label}</button>`;
  }

  function createGameCard(game) {
    const status = getStatusInfo(game.status);
    const playUrl = safeExternalUrl(game.play_url);
    const repoUrl = safeExternalUrl(game.repo_url);
    const firstScreenshot = Array.isArray(game.screenshots) ? game.screenshots[0] : null;
    const titleId = `card-title-${domId(game.id)}`;
    const playAction = playActionMarkup(game, playUrl);
    const tagline = loc(game, 'tagline');
    const repoAction = repoUrl
      ? `<a class="btn btn--ghost" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t('openRepoAria', { title: game.title }))}">REPO <span aria-hidden="true">↗</span></a>`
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
        <span class="card__hover">${game.screenshots && game.screenshots.length > 1 ? t('hoverCycle') : t('openGallery')}</span>
      </div>
      <div class="card__body">
        <h2 class="card__title" id="${escapeHtml(titleId)}">${escapeHtml(game.title)}</h2>
        <p class="card__tagline" title="${escapeHtml(tagline)}">${escapeHtml(tagline)}</p>
        <span class="card__rating" data-card-rating="${escapeHtml(game.id)}">${escapeHtml(ratingText(game.id))}</span>
        <ul class="spec-chips" aria-label="${escapeHtml(t('specsAria'))}">
          <li class="spec-chip spec-chip--engine">${t('chipEngine')}: ${escapeHtml(game.engine)}</li>
          <li class="spec-chip">${t('chipHardware')}: ${escapeHtml(game.hardware)}</li>
          <li class="spec-chip" title="${escapeHtml(game.license)}">${t('chipLicense')}: ${escapeHtml(game.license)}</li>
          <li class="spec-chip spec-chip--ai" title="${escapeHtml(game.ai_model)}">${t('chipAi')}: ${escapeHtml(game.ai_model)}</li>
        </ul>
        <div class="card__actions">
          ${playAction}
          ${repoAction}
          <button class="btn card__gallery" type="button" data-game-open="${escapeHtml(game.id)}" aria-label="${escapeHtml(t('specsForAria', { title: game.title }))}">${t('btnSpecs')}</button>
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
      els.resultCount.innerHTML = t('resultCount', { shown: visible.length, total: state.games.length });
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
          <p class="legal__eyebrow">${t('weeklyEyebrow')} · <time datetime="${weekStart.toISOString().slice(0, 10)}">${formatDate(weekStart.toISOString().slice(0, 10))} – ${formatDate(weekEnd.toISOString().slice(0, 10))}</time></p>
          <h2 id="weeklyTitle">${escapeHtml(game.title)}</h2>
          <p class="weekly__tagline">${escapeHtml(loc(game, 'tagline'))}</p>
          <div class="game-modal__badges">
            <span class="badge badge--3d">3D</span>
          ${ageBadgeMarkup(game)}<span class="badge">${escapeHtml(game.runtime)}</span><span class="badge ${status.className}">${escapeHtml(status.label)}</span>
          </div>
          <div class="weekly__actions">
            ${playActionMarkup(game, playUrl)}
            ${repoUrl ? `<a class="btn btn--ghost" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">REPO <span aria-hidden="true">↗</span></a>` : ''}
            <button class="btn btn--ghost" type="button" data-game-open="${escapeHtml(game.id)}">${t('btnDetails')}</button>
          </div>
          ${ratingMarkup(game)}
        </div>
      </div>
      <p class="weekly__note">${t('weeklyNote')}</p>`;
    els.weekly.hidden = false;
    attachImageFallbacks(els.weeklyBody);
    updateRatingUi();
  }

  function renderActiveChips() {
    if (!els.activeChips) return;
    const chips = [];
    if (state.query.trim()) chips.push({ key: 'query', label: `${t('chipSearch')}: ${state.query.trim()}` });
    const labels = {
      genre: t('chipGenre'),
      runtime: t('chipRuntime'),
      engine: t('chipEngine'),
      hardware: t('chipHardware'),
      ai: t('chipAiPipeline')
    };
    FACET_KEYS.forEach((key) => {
      if (state[key]) chips.push({ key, label: `${labels[key]}: ${state[key]}` });
    });
    if (state.sort !== 'newest') {
      const sortLabels = { az: t('chipSortAz'), engine: t('chipSortEngine'), hardware: t('chipSortHardware') };
      chips.push({ key: 'sort', label: sortLabels[state.sort] });
    }

    els.activeChips.innerHTML = chips.map((chip) => `
      <button class="chip" type="button" data-clear-filter="${escapeHtml(chip.key)}" aria-label="${escapeHtml(t('chipRemoveAria', { label: chip.label }))}">
        ${escapeHtml(chip.label)} <span class="chip__x" aria-hidden="true">×</span>
      </button>`).join('');
    els.activeChips.hidden = chips.length === 0;
  }

  function populateAiOptions() {
    if (!els.facets.ai) return;
    const values = [...new Set(state.games.map((game) => game.ai_model).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'en'));
    els.facets.ai.innerHTML = `<option value="">${t('allPipelines')}</option>` + values.map((value) =>
      `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join('');
    els.facets.ai.value = state.ai || '';
  }

  function showLoadError() {
    if (!els.grid) return;
    catalogFailed = true;
    els.grid.innerHTML = '';
    els.grid.hidden = true;
    if (els.emptyState) {
      els.emptyState.hidden = false;
      els.emptyState.innerHTML = `
        <h2 class="empty-state__title">${t('catalogUnavailable')}</h2>
        <p class="empty-state__text">${t('catalogUnavailableText')}</p>`;
    }
    if (els.resultCount) els.resultCount.textContent = t('catalogUnavailable');
    console.error('NoStudio3D could not load data/games.json.');
  }

  function loadGames(attempt = 0) {
    fetch('data/games.json', { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Catalog JSON must be an array.');
        // The dimension check is intentional: 2D-only entries never reach the grid.
        state.games = data.filter((game) => game && String(game.dimension || '').toUpperCase() === '3D');
        catalogFailed = false;
        state.ratings = loadRatings();
        populateAiOptions();
        renderWeeklyFeature();
        syncFromLocation();
        injectStructuredData();
      })
      .catch(() => {
        // One quiet retry: a single-threaded static host can occasionally
        // drop a connection; only surface the error page after a second miss.
        if (attempt < 1) {
          window.setTimeout(() => loadGames(attempt + 1), 900);
        } else {
          showLoadError();
        }
      });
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
      : [{ src: '', caption: t('illusPreview') }];
    const titleId = 'gameModalTitle';
    const slides = items.map((screenshot, index) => `
      <div class="carousel__slide" data-slide="${index}" ${index === 0 ? '' : 'hidden'}>
        ${screenshotMarkup(game, screenshot, `modal-${game.id}-${index}`, index === 0)}
      </div>`).join('');
    const dots = items.map((screenshot, index) => `
      <button class="carousel__dot" type="button" data-carousel-dot="${index}" aria-label="${escapeHtml(t('dotAria', { n: index + 1, caption: screenshot.caption || t('preview3d') }))}" ${index === 0 ? 'aria-current="true"' : ''}></button>`).join('');
    const playAction = playActionMarkup(game, playUrl, true);
    const repoAction = repoUrl
      ? `<a class="btn btn--ghost" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">${t('btnOpenRepo')} <span aria-hidden="true">↗</span></a>`
      : '';

    els.gameModalBody.innerHTML = `
      <div class="game-modal__top">
        <div class="carousel" aria-label="${escapeHtml(t('screenshotsForAria', { title: game.title }))}">
          <div class="carousel__viewport">
            ${slides}
          </div>
          <p class="carousel__caption" aria-live="polite">${escapeHtml(screenshotCaption(items[0]))}</p>
          <div class="carousel__controls">
            <button class="carousel__nav" type="button" data-carousel-prev aria-label="${t('prevShot')}" ${items.length < 2 ? 'disabled' : ''}>←</button>
            <div class="carousel__dots" role="group" aria-label="${t('chooseShot')}">${dots}</div>
            <span class="carousel__count" aria-live="polite">1 / ${items.length}</span>
            <button class="carousel__nav" type="button" data-carousel-next aria-label="${t('nextShot')}" ${items.length < 2 ? 'disabled' : ''}>→</button>
          </div>
        </div>
        <div class="game-modal__summary">
          <p class="legal__eyebrow">${t('modalEyebrow')} · ${escapeHtml(game.genre)}</p>
          <h2 id="${titleId}">${escapeHtml(game.title)}</h2>
          <p class="game-modal__tagline">${escapeHtml(loc(game, 'tagline'))}</p>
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
        <h3>${t('fullSpecs')}</h3>
        <dl class="spec-list">
          <div><dt>${t('specGenre')}</dt><dd>${escapeHtml(game.genre)}</dd></div>
          <div><dt>${t('specRuntime')}</dt><dd>${escapeHtml(game.runtime)}</dd></div>
          <div><dt>${t('specEngine')}</dt><dd>${escapeHtml(game.engine)}</dd></div>
          <div><dt>${t('specHardware')}</dt><dd>${escapeHtml(game.hardware)}</dd></div>
          <div><dt>${t('specAi')}</dt><dd>${escapeHtml(game.ai_model)}</dd></div>
          <div><dt>${t('specLicense')}</dt><dd>${escapeHtml(game.license)}</dd></div>
          ${game.age_rating ? `<div><dt>${t('specAge')}</dt><dd>${escapeHtml(game.age_rating)} (${t('ageEditorial')})</dd></div>` : ''}
          ${game.cost ? `<div><dt>${t('specCost')}</dt><dd>${escapeHtml(game.cost)} ${t('costSuffix')}</dd></div>` : ''}
          <div><dt>${t('specVerification')}</dt><dd>${escapeHtml(status.label)}</dd></div>
          <div><dt>${t('specAdded')}</dt><dd>${escapeHtml(formatDate(game.added_date))}</dd></div>
          <div><dt>${t('specDimension')}</dt><dd>${escapeHtml(game.dimension)}</dd></div>
        </dl>
        <p class="game-modal__notes"><strong>${t('controlsLabel')}:</strong> ${escapeHtml(loc(game, 'controls'))}</p>
        <p class="game-modal__notes"><strong>${t('notesLabel')}:</strong> ${escapeHtml(loc(game, 'notes'))}</p>
        <p class="game-modal__notes"><strong>${t('imageryLabel')}:</strong> <a href="assets/screenshots/ATTRIBUTION.md" target="_blank" rel="noopener noreferrer">${t('imageryLink')}</a>.</p>
        ${repoUrl ? `<div class="repo-box">
          <span class="visually-hidden">${t('repoUrlLabel')}</span>
          <code class="repo-box__url" title="${escapeHtml(repoUrl)}">${escapeHtml(repoUrl)}</code>
          <button class="btn btn--copy" type="button" data-copy="${escapeHtml(repoUrl)}">${t('copyRepoUrl')}</button>
        </div>` : ''}
      </div>`;

    carousel = { items, index: 0 };
    currentModalId = game.id;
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
    button.textContent = copied ? t('copied') : t('copyManually');
    if (!copied) window.prompt(t('copyPrompt'), text);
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
        ? `<button class="btn btn--copy" type="button" data-copy="${escapeHtml(address)}">${t('copyNetwork', { network })}</button>`
        : `<a class="btn btn--copy" href="mailto:${SITE.contact}?subject=${encodeURIComponent(t('donationSubject', { network }))}">${t('emailInquiry')}</a>`;
      return `<li>
        <span class="donate__network">${escapeHtml(network)}</span>
        <span class="donate__address">${configured ? escapeHtml(address) : t('addrNotPublished')}</span>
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
          <p class="legal__eyebrow">${t('modEyebrow')}</p>
          <h3 class="card__title">${escapeHtml(mod.title)}</h3>
          <p class="card__tagline"><strong>${escapeHtml(mod.ai_function)}</strong></p>
          <p class="mod-card__text">${escapeHtml(mod.description)}</p>
          <ul class="spec-chips" aria-label="${escapeHtml(t('modSpecsAria'))}">
            <li class="spec-chip spec-chip--engine">${t('modBaseGame')}: ${escapeHtml(mod.base_game)}</li>
            <li class="spec-chip">${t('modCost')}: ${escapeHtml(mod.cost)}</li>
            <li class="spec-chip" title="${escapeHtml(mod.license)}">${t('modLicense')}: ${escapeHtml(mod.license)}</li>
          </ul>
          <p class="mod-card__req"><strong>${t('modRequirements')}:</strong> ${escapeHtml(mod.requirements)}</p>
          <div class="card__actions">
            <a class="btn btn--play" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t('downloadAria', { title: mod.title }))}">${t('btnDownloadMod')} <span aria-hidden="true">↗</span></a>
          </div>
        </div>`;
      els.modsGrid.appendChild(card);
    });
  }

  function applyStaticLang() {
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => { el.setAttribute('title', t(el.dataset.i18nTitle)); });
  }

  function applyLang(lang, rerender = true) {
    currentLang = lang === 'de' ? 'de' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (error) {
      // Storage unavailable (private mode): the switch still applies for this visit.
    }
    const isCatalogPage = Boolean(document.getElementById('gameGrid'));
    if (isCatalogPage) {
      document.documentElement.lang = currentLang;
      document.title = t('docTitle');
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', t('metaDesc'));
    }
    applyStaticLang();
    document.querySelectorAll('[data-lang-set]').forEach((button) => {
      const active = button.dataset.langSet === currentLang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (!rerender) return;
    renderMods();
    renderDonationOptions();
    populateAiOptions();
    if (catalogFailed) {
      showLoadError();
      return;
    }
    if (state.games.length) {
      renderCatalog();
      renderWeeklyFeature();
    }
    if (activeModal && activeModal.id === 'modalGame' && currentModalId) {
      const game = state.games.find((entry) => entry.id === currentModalId);
      if (game) renderGameModal(game);
    }
  }

  function setLang(lang) {
    applyLang(lang, true);
  }
  function init() {
    cacheElements();
    applyLang(currentLang, false);
    document.querySelectorAll('[data-lang-set]').forEach((button) => {
      button.addEventListener('click', () => setLang(button.dataset.langSet));
    });
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleGlobalKeydown);
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('storage', (event) => {
      if (event.key === LANG_STORAGE_KEY) {
        applyLang(storedLang(), true);
        return;
      }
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
