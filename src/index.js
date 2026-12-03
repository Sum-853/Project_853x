const html = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#11131a">
  <title>Stillpoint — Search</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <style>
    :root {
      color-scheme: dark;
      --font-main: Inter, ui-sans-serif, system-ui, sans-serif;
      --accent: #c6a9ff;
      --shade: 0.38;
      font-family: var(--font-main);
      font-size: 16px;
      color: #fff;
      background: #11131a;
    }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; overflow-x: hidden; background: #11131a; }
    button, input, select { font: inherit; }
    button { color: inherit; }
    #backdrop, #shade { position: fixed; inset: 0; pointer-events: none; }
    #backdrop { z-index: -2; background: radial-gradient(ellipse at 50% 30%, #52536b 0, #222431 42%, #11131a 100%); background-size: cover; background-position: center; }
    #backdrop video, #backdrop img { width: 100%; height: 100%; object-fit: cover; }
    #shade { z-index: -1; background: rgba(5, 7, 12, var(--shade)); transition: background .2s ease; }
    .topbar { position: absolute; z-index: 3; top: 22px; left: 28px; right: 28px; display: flex; justify-content: space-between; align-items: center; }
    .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: #fff; font-weight: 650; letter-spacing: .03em; }
    .brand-mark { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 50%; color: #14131a; background: var(--accent); font-size: 15px; }
    .top-actions { display: flex; gap: 10px; align-items: center; }
    .quiet-button, .icon-button { border: 1px solid #ffffff26; background: #10111770; backdrop-filter: blur(14px); border-radius: 999px; padding: 10px 15px; cursor: pointer; transition: background .2s, border-color .2s; }
    .quiet-button:hover, .icon-button:hover { background: #ffffff20; border-color: #ffffff55; }
    .quiet-button { font-size: .88rem; }
    .stage { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 95px 24px 48px; transition: min-height .3s ease; }
    .stage.has-results { min-height: auto; justify-content: flex-start; padding-top: 15vh; padding-bottom: 48px; }
    .welcome { text-align: center; margin-bottom: 26px; }
    .eyebrow { color: #ffffffa6; font-size: .78rem; text-transform: uppercase; letter-spacing: .2em; margin: 0 0 12px; }
    h1 { font-size: clamp(2.4rem, 6vw, 4.6rem); font-weight: 450; letter-spacing: -.055em; margin: 0; text-shadow: 0 3px 30px #0005; }
    .search-wrap { width: min(680px, 100%); position: relative; }
    .search-form { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 9px 8px 19px; border: 1px solid #ffffff38; border-radius: 18px; background: #171922a6; box-shadow: 0 18px 70px #0004; backdrop-filter: blur(20px); }
    .search-icon { width: 20px; height: 20px; color: #ffffffa0; flex: 0 0 auto; }
    .search-input { min-width: 0; flex: 1; background: transparent; outline: none; border: 0; color: white; font-size: 1rem; padding: 10px 0; }
    .search-input::placeholder { color: #ffffff8a; }
    .search-submit { flex: 0 0 auto; border: 0; border-radius: 12px; color: #17131e; background: var(--accent); padding: 11px 18px; font-size: .9rem; font-weight: 650; cursor: pointer; }
    .search-submit:hover { filter: brightness(1.08); }
    .verse { width: min(590px, 100%); margin: 28px auto 0; text-align: center; color: #ffffffd6; transition: opacity .25s; }
    .verse[hidden] { display: none; }
    .verse.searched { position: fixed; z-index: 2; right: 24px; bottom: 20px; width: min(320px, calc(100vw - 120px)); margin: 0; padding: 12px 14px; border: 1px solid #ffffff24; border-radius: 14px; background: #11131aab; backdrop-filter: blur(16px); }
    .verse.searched .verse-text { font-size: .82rem; line-height: 1.5; }
    .verse.searched .verse-tools { display: block; margin: 4px 0 0; }
    .verse-text { font-size: 1.02rem; line-height: 1.7; margin: 0 0 7px; text-shadow: 0 2px 14px #0007; }
    .verse-ref { font-size: .8rem; color: var(--accent); letter-spacing: .04em; }
    .verse-tools { display: inline-flex; gap: 5px; margin-left: 7px; vertical-align: middle; }
    .verse-tools button { border: 0; background: transparent; opacity: .7; cursor: pointer; font-size: .76rem; padding: 4px; }
    .verse-tools button:hover { opacity: 1; }
    .results { width: min(760px, 100%); margin: 48px auto 0; display: grid; gap: 12px; }
    .results:empty { display: none; }
    .result-card { display: flex; gap: 18px; align-items: flex-start; padding: 19px 21px; border: 1px solid #ffffff25; border-radius: 16px; background: #11131aaa; backdrop-filter: blur(18px); box-shadow: 0 8px 24px #0002; }
    .result-body { min-width: 0; flex: 1; }
    .result-title { color: var(--accent); text-decoration: none; font-size: 1.06rem; font-weight: 600; }
    .result-title:hover { text-decoration: underline; }
    .result-url { color: #ffffff9b; font-size: .76rem; overflow-wrap: anywhere; margin: 5px 0 8px; }
    .result-snippet { color: #ffffffd6; margin: 0; font-size: .9rem; line-height: 1.55; }
    .result-image { width: 112px; max-height: 90px; object-fit: cover; border-radius: 10px; }
    .status { padding: 18px; border-radius: 14px; text-align: center; color: #ffddd8; background: #341f20bd; border: 1px solid #ffaaa344; }
    .empty-status { color: #ffffffcf; background: #151721bd; border-color: #ffffff25; }
    .mode-tabs { display: flex; justify-content: center; gap: 7px; margin-top: 13px; }
    .mode-tabs button { border: 1px solid transparent; background: transparent; color: #ffffffa8; font-size: .82rem; padding: 7px 14px; border-radius: 999px; cursor: pointer; }
    .mode-tabs button[aria-pressed="true"] { border-color: #ffffff33; color: #fff; background: #ffffff19; }
    .footer-note { position: fixed; bottom: 17px; left: 24px; color: #ffffff79; font-size: .72rem; }
    .drawer-scrim { position: fixed; z-index: 4; inset: 0; background: #0008; opacity: 0; visibility: hidden; transition: .2s; }
    .drawer-scrim.open { opacity: 1; visibility: visible; }
    .settings { position: fixed; z-index: 5; top: 0; right: 0; bottom: 0; width: min(390px, 92vw); padding: 28px; overflow-y: auto; transform: translateX(102%); transition: transform .25s ease; background: #171922f2; border-left: 1px solid #ffffff20; backdrop-filter: blur(24px); box-shadow: -20px 0 60px #0005; }
    .settings.open { transform: translateX(0); }
    .panel-heading { display: flex; justify-content: space-between; align-items: center; margin-bottom: 26px; }
    .panel-heading h2 { font-size: 1.2rem; margin: 0; font-weight: 600; }
    .close-button { border: 0; background: #ffffff16; border-radius: 50%; width: 34px; height: 34px; cursor: pointer; font-size: 1.1rem; }
    .setting { border-top: 1px solid #ffffff19; padding: 18px 0; }
    .setting label, .setting-title { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: .85rem; margin-bottom: 11px; }
    .setting small { display: block; color: #ffffff8c; font-size: .74rem; line-height: 1.5; margin-top: 7px; }
    .setting input[type="text"], .setting input[type="url"], .setting select { width: 100%; padding: 10px 11px; color: #fff; border: 1px solid #ffffff28; border-radius: 9px; background: #ffffff10; outline: none; }
    .setting select option { color: #111; }
    .setting input[type="range"] { width: 100%; accent-color: var(--accent); }
    .setting input[type="color"] { width: 40px; height: 30px; border: 0; background: transparent; cursor: pointer; }
    .setting input[type="file"] { width: 100%; color: #ffffffb8; font-size: .76rem; }
    .setting-row { display: flex; gap: 8px; }
    .setting-row button { white-space: nowrap; border: 1px solid #ffffff28; border-radius: 9px; background: #ffffff12; padding: 8px 10px; cursor: pointer; }
    .setting-row input { min-width: 0; }
    .music-dock { position: fixed; z-index: 6; right: 0; top: 50%; transform: translateY(-50%); width: 62px; height: 210px; overflow: hidden; border: 1px solid #ffffff2d; border-right: 0; border-radius: 20px 0 0 20px; background: #171922dc; backdrop-filter: blur(20px); box-shadow: 0 10px 45px #0004; transition: width .28s ease, height .28s ease; }
    .music-dock.expanded { width: min(360px, calc(100vw - 24px)); height: min(570px, calc(100vh - 40px)); border-right: 1px solid #ffffff2d; border-radius: 20px 0 0 20px; }
    .music-toggle { position: absolute; inset: 0 auto 0 0; width: 61px; border: 0; background: transparent; cursor: pointer; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 12px; }
    .music-dock.expanded .music-toggle { height: 60px; bottom: auto; }
    .disc { display: grid; place-items: center; width: 37px; height: 37px; border: 1px solid #ffffff8a; border-radius: 50%; color: var(--accent); font-size: 1.2rem; animation: spin 8s linear infinite paused; }
    .disc.playing { animation-play-state: running; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .music-label { writing-mode: vertical-rl; text-transform: uppercase; letter-spacing: .16em; font-size: .67rem; color: #ffffffc0; }
    .music-dock.expanded .music-label { display: none; }
    .music-content { display: none; padding: 19px 17px 18px 76px; height: 100%; overflow-y: auto; }
    .music-dock.expanded .music-content { display: flex; flex-direction: column; }
    .music-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 14px; }
    .music-head h2 { font-size: 1rem; margin: 0; }
    .music-head button { border: 0; background: transparent; cursor: pointer; color: #ffffffb8; font-size: .8rem; }
    .now-playing { margin: 9px 0 14px; padding: 12px; border-radius: 12px; background: #ffffff0e; }
    .now-playing strong { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: .86rem; }
    .now-playing span { display: block; margin-top: 4px; color: #ffffff84; font-size: .72rem; }
    .music-controls { display: flex; align-items: center; gap: 9px; }
    .music-controls button { border: 0; border-radius: 50%; width: 34px; height: 34px; background: #ffffff17; cursor: pointer; }
    .music-controls input { flex: 1; min-width: 0; accent-color: var(--accent); }
    .track-list { display: grid; gap: 6px; margin-top: 14px; overflow-y: auto; }
    .track-row { display: flex; align-items: center; gap: 8px; border-radius: 9px; padding: 8px; background: #ffffff08; }
    .track-play { border: 0; background: transparent; color: var(--accent); cursor: pointer; }
    .track-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .78rem; }
    .track-remove { border: 0; background: transparent; color: #ffffff80; cursor: pointer; }
    .music-upload { display: grid; gap: 7px; margin-top: auto; padding-top: 15px; }
    .music-upload label { cursor: pointer; text-align: center; border: 1px dashed #ffffff47; border-radius: 10px; padding: 11px; color: #ffffffc4; font-size: .78rem; }
    .music-upload input { display: none; }
    .music-message { color: #ffffff9f; font-size: .72rem; line-height: 1.45; margin: 8px 0 0; }
    .searching { text-align: center; color: #ffffffbb; padding: 16px; }
    @media (max-width: 600px) {
      .topbar { top: 16px; left: 16px; right: 16px; }
      .stage { padding-left: 18px; padding-right: 18px; }
      .stage.has-results { padding-top: 13vh; }
      .result-card { padding: 15px; }
      .result-image { width: 78px; }
      .music-dock { height: 170px; }
      .footer-note { display: none; }
      .verse.searched { right: 12px; bottom: 12px; width: min(250px, calc(100vw - 95px)); padding: 9px; }
      .verse.searched .verse-text { font-size: .74rem; }
    }
  </style>
</head>
<body>
  <div id="backdrop" aria-hidden="true"></div>
  <div id="shade" aria-hidden="true"></div>
  <header class="topbar">
    <a class="brand" href="/" aria-label="Stillpoint home"><span class="brand-mark">✳</span> stillpoint</a>
    <div class="top-actions">
      <button class="quiet-button" id="ambient-toggle" type="button" aria-label="Toggle ambient sound">♫ <span id="ambient-label">Sound off</span></button>
      <button class="quiet-button" id="settings-open" type="button">Customize</button>
    </div>
  </header>
  <main class="stage" id="stage">
    <div class="welcome" id="welcome">
      <p class="eyebrow" id="greeting">A little space to explore</p>
      <h1>Find your stillpoint.</h1>
    </div>
    <div class="search-wrap">
      <form class="search-form" id="search-form">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
        <input class="search-input" id="search-input" name="q" type="search" placeholder="Search the web..." autocomplete="off" aria-label="Search">
        <button class="search-submit" type="submit">Search</button>
      </form>
      <nav class="mode-tabs" aria-label="Search type">
        <button type="button" data-mode="web" aria-pressed="true">Web</button>
        <button type="button" data-mode="image" aria-pressed="false">Images</button>
      </nav>
    </div>
    <section class="verse" id="verse" aria-live="polite">
      <p class="verse-text" id="verse-text"></p>
      <span class="verse-ref" id="verse-ref"></span>
      <span class="verse-tools">
        <button type="button" id="verse-copy" aria-label="Copy verse">Copy</button>
        <button type="button" id="verse-new" aria-label="Show another verse">New verse</button>
      </span>
    </section>
    <section class="results" id="results" aria-live="polite"></section>
  </main>
  <div class="footer-note">Your page, your pace.</div>
  <div class="drawer-scrim" id="scrim"></div>
  <aside class="settings" id="settings" aria-label="Customize your page" aria-hidden="true">
    <div class="panel-heading"><h2>Make it yours</h2><button class="close-button" id="settings-close" type="button" aria-label="Close settings">×</button></div>
    <div class="setting">
      <label for="font-choice">Typeface</label>
      <select id="font-choice">
        <option value="Inter">Inter — Modern</option><option value="Plus Jakarta Sans">Plus Jakarta Sans — Soft</option>
        <option value="Merriweather">Merriweather — Editorial</option><option value="Playfair Display">Playfair Display — Classic</option>
        <option value="JetBrains Mono">JetBrains Mono — Mono</option>
      </select>
    </div>
    <div class="setting"><label for="font-size">Text size <span id="font-size-value">16px</span></label><input id="font-size" type="range" min="14" max="21" value="16"></div>
    <div class="setting"><label for="accent-color">Accent color <input id="accent-color" type="color" value="#c6a9ff"></label></div>
    <div class="setting"><label for="shade-range">Background dim <span id="shade-value">38%</span></label><input id="shade-range" type="range" min="0" max="80" value="38"></div>
    <div class="setting">
      <label for="background-url">Background image or video URL</label>
      <div class="setting-row"><input id="background-url" type="url" placeholder="https://example.com/scene.mp4"><button id="background-apply" type="button">Apply</button></div>
      <small>Use a direct image or .mp4/.webm link. A local upload stays in this browser.</small>
    </div>
    <div class="setting"><label for="background-file">Upload a background</label><input id="background-file" type="file" accept="image/*,video/mp4,video/webm"></div>
    <div class="setting">
      <label for="audio-url">Ambient audio URL</label>
      <div class="setting-row"><input id="audio-url" type="url" placeholder="https://example.com/rain.mp3"><button id="audio-apply" type="button">Save</button></div>
      <small>Audio starts only after you press Sound.</small>
    </div>
    <div class="setting"><label for="audio-volume">Ambient volume <span id="audio-volume-value">35%</span></label><input id="audio-volume" type="range" min="0" max="100" value="35"></div>
    <div class="setting"><label><span>Daily verse</span><input id="verse-visible" type="checkbox" checked></label></div>
    <div class="setting"><button class="quiet-button" id="reset-settings" type="button">Reset appearance</button></div>
  </aside>
  <aside class="music-dock" id="music-dock" aria-label="Music player">
    <button class="music-toggle" id="music-toggle" type="button" aria-expanded="false" aria-label="Expand music player">
      <span class="disc" id="disc">◉</span><span class="music-label">Your music</span>
    </button>
    <div class="music-content">
      <div class="music-head"><h2>Your music</h2><button id="clear-tracks" type="button">Clear library</button></div>
      <div class="now-playing"><strong id="track-title">Nothing playing</strong><span id="track-subtitle">Import an audio ZIP to begin</span></div>
      <div class="music-controls">
        <button id="previous-track" type="button" aria-label="Previous track">‹</button>
        <button id="play-track" type="button" aria-label="Play or pause music">▶</button>
        <button id="next-track" type="button" aria-label="Next track">›</button>
        <input id="music-volume" type="range" min="0" max="100" value="55" aria-label="Music volume">
      </div>
      <div class="track-list" id="track-list"></div>
      <div class="music-upload">
        <label for="music-zip">＋ Add songs from ZIP</label><input id="music-zip" type="file" accept=".zip,application/zip">
        <p class="music-message" id="music-message">ZIPs are unpacked on your device. Audio files are kept in this browser.</p>
      </div>
    </div>
  </aside>
  <audio id="ambient-audio" loop></audio>
  <audio id="music-audio"></audio>
  <script src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js" crossorigin="anonymous"></script>
  <script>
    const verses = [
      { text: "Be still, and know that I am God.", ref: "Psalm 46:10 · KJV" },
      { text: "The Lord is my shepherd; I shall not want.", ref: "Psalm 23:1 · KJV" },
      { text: "I can do all things through Christ which strengtheneth me.", ref: "Philippians 4:13 · KJV" },
      { text: "For we walk by faith, not by sight.", ref: "2 Corinthians 5:7 · KJV" },
      { text: "The peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.", ref: "Philippians 4:7 · KJV" },
      { text: "Let all that you do be done in love.", ref: "1 Corinthians 16:14 · ESV" },
      { text: "Cast all your anxiety on him because he cares for you.", ref: "1 Peter 5:7 · NIV" },
      { text: "The Lord is good to all; he has compassion on all he has made.", ref: "Psalm 145:9 · NIV" },
      { text: "Trust in the Lord with all your heart and lean not on your own understanding.", ref: "Proverbs 3:5 · NIV" },
      { text: "In quietness and trust is your strength.", ref: "Isaiah 30:15 · NIV" }
    ];
    const $ = (selector) => document.querySelector(selector);
    const dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open("stillpoint-library", 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("media")) db.createObjectStore("media", { keyPath: "id" });
        if (!db.objectStoreNames.contains("tracks")) db.createObjectStore("tracks", { keyPath: "id" });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const dbAction = async (store, mode, action) => {
      const db = await dbPromise;
      return new Promise((resolve, reject) => {
        const tx = db.transaction(store, mode);
        const result = action(tx.objectStore(store));
        tx.oncomplete = () => resolve(result?.result);
        tx.onerror = () => reject(tx.error);
      });
    };
    const settings = {
      font: "Inter", size: 16, accent: "#c6a9ff", shade: 38, backgroundUrl: "",
      audioUrl: "", audioVolume: 35, verseVisible: true, musicVolume: 55
    };
    let mode = "web";
    let verseIndex = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000) % verses.length;
    let tracks = [];
    let currentTrack = -1;
    let mediaObjectUrl = "";
    let searchSequence = 0;
    const ambientAudio = $("#ambient-audio");
    const musicAudio = $("#music-audio");

    function safeHttpUrl(value) {
      try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
      } catch {
        return "";
      }
    }
    function renderVerse(index) {
      verseIndex = (index + verses.length) % verses.length;
      $("#verse-text").textContent = "“" + verses[verseIndex].text + "”";
      $("#verse-ref").textContent = verses[verseIndex].ref;
    }
    function loadSettings() {
      try {
        const stored = JSON.parse(localStorage.getItem("stillpoint-settings") || "{}");
        Object.assign(settings, stored);
      } catch {
        localStorage.removeItem("stillpoint-settings");
      }
      $("#font-choice").value = settings.font;
      $("#font-size").value = settings.size;
      $("#font-size-value").textContent = settings.size + "px";
      $("#accent-color").value = settings.accent;
      $("#shade-range").value = settings.shade;
      $("#shade-value").textContent = settings.shade + "%";
      $("#background-url").value = settings.backgroundUrl || "";
      $("#audio-url").value = settings.audioUrl || "";
      $("#audio-volume").value = settings.audioVolume;
      $("#audio-volume-value").textContent = settings.audioVolume + "%";
      $("#verse-visible").checked = settings.verseVisible;
      $("#verse").hidden = !settings.verseVisible;
      $("#music-volume").value = settings.musicVolume;
      applySettings();
    }
    function persistSettings() {
      localStorage.setItem("stillpoint-settings", JSON.stringify(settings));
    }
    function applySettings() {
      document.documentElement.style.setProperty("--font-main", '"' + settings.font + '", sans-serif');
      document.documentElement.style.setProperty("--accent", settings.accent);
      document.documentElement.style.setProperty("--shade", Number(settings.shade) / 100);
      document.documentElement.style.fontSize = settings.size + "px";
      const fontLink = document.querySelector("#dynamic-font");
      if (fontLink) fontLink.remove();
      const link = document.createElement("link");
      link.id = "dynamic-font";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(settings.font).replace(/%20/g, "+") + ":wght@400;500;600;700&display=swap";
      document.head.append(link);
      ambientAudio.volume = Number(settings.audioVolume) / 100;
      musicAudio.volume = Number(settings.musicVolume) / 100;
      ambientAudio.src = safeHttpUrl(settings.audioUrl);
      if (settings.backgroundUrl) showBackground(settings.backgroundUrl);
      else if (!mediaObjectUrl) $("#backdrop").replaceChildren();
    }
    function showBackground(url) {
      const safe = safeHttpUrl(url) || (url.startsWith("blob:") ? url : "");
      if (!safe) return;
      const host = $("#backdrop");
      host.replaceChildren();
      const isVideo = /\.(mp4|webm|mov)(?:$|[?#])/i.test(safe);
      const media = document.createElement(isVideo ? "video" : "img");
      media.src = safe;
      if (isVideo) { media.autoplay = true; media.loop = true; media.muted = true; media.playsInline = true; }
      media.onerror = () => { host.replaceChildren(); setStatus("The background media could not be loaded. Check the URL and try again."); };
      host.append(media);
    }
    function setStatus(message, empty = false) {
      const box = document.createElement("div");
      box.className = "status" + (empty ? " empty-status" : "");
      box.textContent = message;
      $("#results").replaceChildren(box);
    }
    function renderResults(items, type) {
      const container = $("#results");
      container.replaceChildren();
      if (!items.length) return setStatus("No results found. Try a different search.", true);
      for (const item of items) {
        const card = document.createElement("article");
        card.className = "result-card";
        const body = document.createElement("div");
        body.className = "result-body";
        const title = document.createElement("a");
        title.className = "result-title";
        title.textContent = item.title || item.link;
        title.href = safeHttpUrl(item.link) || "#";
        title.target = "_blank";
        title.rel = "noopener noreferrer";
        const url = document.createElement("div");
        url.className = "result-url";
        url.textContent = item.displayLink || item.link || "";
        body.append(title, url);
        if (item.snippet) {
          const snippet = document.createElement("p");
          snippet.className = "result-snippet";
          snippet.textContent = item.snippet;
          body.append(snippet);
        }
        card.append(body);
        const imageUrl = type === "image" ? safeHttpUrl(item.image?.thumbnailLink) : "";
        if (imageUrl) {
          const image = document.createElement("img");
          image.className = "result-image";
          image.src = imageUrl;
          image.alt = item.title || "Search result image";
          image.loading = "lazy";
          card.append(image);
        }
        container.append(card);
      }
    }
    async function search(query, searchMode, updateUrl = true) {
      const trimmed = query.trim();
      if (!trimmed) return;
      const sequence = ++searchSequence;
      $("#search-input").value = trimmed;
      $("#stage").classList.add("has-results");
      $("#welcome").hidden = true;
      $("#verse").classList.add("searched");
      document.querySelectorAll("[data-mode]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.mode === searchMode)));
      mode = searchMode;
      $("#results").replaceChildren(Object.assign(document.createElement("div"), { className: "searching", textContent: "Searching…" }));
      if (updateUrl) history.pushState({ q: trimmed, mode: searchMode }, "", "/?q=" + encodeURIComponent(trimmed) + "&type=" + searchMode);
      try {
        const response = await fetch("/api/search?q=" + encodeURIComponent(trimmed) + "&type=" + searchMode, { headers: { Accept: "application/json" } });
        const data = await response.json();
        if (sequence !== searchSequence) return;
        if (!response.ok) return setStatus(data.error || "Search is unavailable. Please try again.");
        renderResults(data.items || [], searchMode);
      } catch {
        if (sequence === searchSequence) setStatus("Could not reach search. Check your connection and try again.");
      }
    }
    function openSettings(open) {
      $("#settings").classList.toggle("open", open);
      $("#settings").setAttribute("aria-hidden", String(!open));
      $("#scrim").classList.toggle("open", open);
    }
    function updateTrackUI() {
      const track = tracks[currentTrack];
      $("#track-title").textContent = track ? track.name : "Nothing playing";
      $("#track-subtitle").textContent = track ? "Your library" : "Import an audio ZIP to begin";
      $("#play-track").textContent = !musicAudio.paused && track ? "Ⅱ" : "▶";
      $("#disc").classList.toggle("playing", !musicAudio.paused && Boolean(track));
      const list = $("#track-list");
      list.replaceChildren();
      for (const [index, item] of tracks.entries()) {
        const row = document.createElement("div");
        row.className = "track-row";
        const play = document.createElement("button");
        play.className = "track-play";
        play.type = "button";
        play.textContent = index === currentTrack && !musicAudio.paused ? "Ⅱ" : "▶";
        play.setAttribute("aria-label", "Play " + item.name);
        play.addEventListener("click", () => playTrack(index));
        const name = document.createElement("span");
        name.className = "track-name";
        name.textContent = item.name;
        const remove = document.createElement("button");
        remove.className = "track-remove";
        remove.type = "button";
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Remove " + item.name);
        remove.addEventListener("click", () => removeTrack(item.id));
        row.append(play, name, remove);
        list.append(row);
      }
    }
    async function loadTracks() {
      tracks = await dbAction("tracks", "readonly", (store) => store.getAll()) || [];
      tracks.sort((a, b) => a.name.localeCompare(b.name));
      updateTrackUI();
    }
    async function playTrack(index) {
      if (!tracks.length) return;
      const next = (index + tracks.length) % tracks.length;
      if (next === currentTrack && !musicAudio.paused) {
        musicAudio.pause();
        updateTrackUI();
        return;
      }
      currentTrack = next;
      const track = tracks[currentTrack];
      musicAudio.src = URL.createObjectURL(track.blob);
      try {
        await musicAudio.play();
      } catch {
        $("#music-message").textContent = "This audio file could not be played by your browser.";
      }
      updateTrackUI();
    }
    async function removeTrack(id) {
      await dbAction("tracks", "readwrite", (store) => store.delete(id));
      if (tracks[currentTrack]?.id === id) { musicAudio.pause(); currentTrack = -1; }
      await loadTracks();
    }

    $("#search-form").addEventListener("submit", (event) => {
      event.preventDefault();
      search($("#search-input").value, mode);
    });
    document.querySelectorAll("[data-mode]").forEach((button) => button.addEventListener("click", () => {
      mode = button.dataset.mode;
      const query = $("#search-input").value.trim();
      if (query) search(query, mode);
      else document.querySelectorAll("[data-mode]").forEach((tab) => tab.setAttribute("aria-pressed", String(tab === button)));
    }));
    $("#settings-open").addEventListener("click", () => openSettings(true));
    $("#settings-close").addEventListener("click", () => openSettings(false));
    $("#scrim").addEventListener("click", () => openSettings(false));
    $("#font-choice").addEventListener("change", (event) => { settings.font = event.target.value; persistSettings(); applySettings(); });
    $("#font-size").addEventListener("input", (event) => { settings.size = Number(event.target.value); $("#font-size-value").textContent = settings.size + "px"; persistSettings(); applySettings(); });
    $("#accent-color").addEventListener("input", (event) => { settings.accent = event.target.value; persistSettings(); applySettings(); });
    $("#shade-range").addEventListener("input", (event) => { settings.shade = Number(event.target.value); $("#shade-value").textContent = settings.shade + "%"; persistSettings(); applySettings(); });
    $("#background-apply").addEventListener("click", async () => {
      settings.backgroundUrl = safeHttpUrl($("#background-url").value);
      if (!settings.backgroundUrl && $("#background-url").value.trim()) return setStatus("Please enter a valid http or https media URL.");
      await dbAction("media", "readwrite", (store) => store.delete("background"));
      mediaObjectUrl = "";
      persistSettings();
      applySettings();
    });
    $("#background-file").addEventListener("change", async (event) => {
      const file = event.target.files[0];
      if (!file) return;
      await dbAction("media", "readwrite", (store) => store.put({ id: "background", name: file.name, blob: file }));
      settings.backgroundUrl = "";
      mediaObjectUrl = URL.createObjectURL(file);
      persistSettings();
      showBackground(mediaObjectUrl);
      event.target.value = "";
    });
    $("#audio-apply").addEventListener("click", () => {
      const value = $("#audio-url").value.trim();
      settings.audioUrl = value ? safeHttpUrl(value) : "";
      if (value && !settings.audioUrl) return setStatus("Please enter a valid http or https audio URL.");
      persistSettings();
      applySettings();
      $("#ambient-label").textContent = "Sound off";
    });
    $("#audio-volume").addEventListener("input", (event) => { settings.audioVolume = Number(event.target.value); $("#audio-volume-value").textContent = settings.audioVolume + "%"; persistSettings(); applySettings(); });
    $("#verse-visible").addEventListener("change", (event) => { settings.verseVisible = event.target.checked; $("#verse").hidden = !settings.verseVisible; persistSettings(); });
    $("#reset-settings").addEventListener("click", async () => {
      localStorage.removeItem("stillpoint-settings");
      Object.assign(settings, { font: "Inter", size: 16, accent: "#c6a9ff", shade: 38, backgroundUrl: "", audioUrl: "", audioVolume: 35, verseVisible: true });
      await dbAction("media", "readwrite", (store) => store.delete("background"));
      mediaObjectUrl = "";
      loadSettings();
      $("#backdrop").replaceChildren();
      ambientAudio.pause();
      $("#ambient-label").textContent = "Sound off";
    });
    $("#ambient-toggle").addEventListener("click", async () => {
      if (!ambientAudio.src) {
        $("#ambient-label").textContent = "Set audio in Customize";
        return;
      }
      if (ambientAudio.paused) {
        try { await ambientAudio.play(); $("#ambient-label").textContent = "Sound on"; }
        catch { $("#ambient-label").textContent = "Audio unavailable"; }
      } else {
        ambientAudio.pause();
        $("#ambient-label").textContent = "Sound off";
      }
    });
    $("#verse-new").addEventListener("click", () => {
      const next = Math.floor(Math.random() * (verses.length - 1));
      renderVerse(next >= verseIndex ? next + 1 : next);
    });
    $("#verse-copy").addEventListener("click", async () => {
      const text = verses[verseIndex].text + " — " + verses[verseIndex].ref;
      try { await navigator.clipboard.writeText(text); $("#verse-copy").textContent = "Copied"; setTimeout(() => $("#verse-copy").textContent = "Copy", 1200); }
      catch { $("#verse-copy").textContent = "Unavailable"; }
    });
    $("#music-toggle").addEventListener("click", () => {
      const open = $("#music-dock").classList.toggle("expanded");
      $("#music-toggle").setAttribute("aria-expanded", String(open));
    });
    $("#play-track").addEventListener("click", () => {
      if (currentTrack < 0 && tracks.length) playTrack(0);
      else if (musicAudio.paused) musicAudio.play().then(updateTrackUI).catch(() => { $("#music-message").textContent = "This audio file could not be played."; });
      else musicAudio.pause();
      updateTrackUI();
    });
    $("#previous-track").addEventListener("click", () => playTrack(currentTrack - 1));
    $("#next-track").addEventListener("click", () => playTrack(currentTrack + 1));
    musicAudio.addEventListener("ended", () => playTrack(currentTrack + 1));
    musicAudio.addEventListener("play", updateTrackUI);
    musicAudio.addEventListener("pause", updateTrackUI);
    $("#music-volume").addEventListener("input", (event) => {
      settings.musicVolume = Number(event.target.value);
      musicAudio.volume = settings.musicVolume / 100;
      persistSettings();
    });
    $("#music-zip").addEventListener("change", async (event) => {
      const file = event.target.files[0];
      if (!file) return;
      const message = $("#music-message");
      if (!window.JSZip) { message.textContent = "ZIP support could not load. Check your connection and try again."; return; }
      if (file.size > 100 * 1024 * 1024) { message.textContent = "ZIP files must be 100 MB or smaller."; event.target.value = ""; return; }
      message.textContent = "Unpacking songs on this device…";
      try {
        const archive = await JSZip.loadAsync(file);
        const audioFiles = Object.values(archive.files).filter((entry) => !entry.dir && /\.(mp3|m4a|aac|ogg|opus|wav|flac|webm)$/i.test(entry.name));
        if (!audioFiles.length) { message.textContent = "No supported audio files were found in that ZIP."; event.target.value = ""; return; }
        let totalSize = 0;
        for (const entry of audioFiles) {
          const blob = await entry.async("blob");
          totalSize += blob.size;
          if (totalSize > 200 * 1024 * 1024) throw new Error("Unpacked audio exceeds 200 MB.");
          const name = entry.name.split("/").pop();
          const id = crypto.randomUUID();
          const mime = ({ mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg", opus: "audio/ogg", wav: "audio/wav", flac: "audio/flac", webm: "audio/webm" })[name.split(".").pop().toLowerCase()] || "application/octet-stream";
          await dbAction("tracks", "readwrite", (store) => store.put({ id, name, blob: new Blob([blob], { type: mime }) }));
        }
        await loadTracks();
        message.textContent = "Added " + audioFiles.length + (audioFiles.length === 1 ? " song." : " songs.") + " to your library.";
      } catch (error) {
        message.textContent = error instanceof Error && error.message === "Unpacked audio exceeds 200 MB."
          ? error.message
          : "Could not read that ZIP or save its songs. Check the archive and available browser storage.";
      }
      event.target.value = "";
    });
    $("#clear-tracks").addEventListener("click", async () => {
      musicAudio.pause();
      currentTrack = -1;
      await dbAction("tracks", "readwrite", (store) => store.clear());
      await loadTracks();
      $("#music-message").textContent = "Your music library is empty.";
    });
    window.addEventListener("popstate", () => {
      const params = new URLSearchParams(location.search);
      if (params.get("q")) search(params.get("q"), params.get("type") === "image" ? "image" : "web", false);
      else { $("#stage").classList.remove("has-results"); $("#welcome").hidden = false; $("#results").replaceChildren(); $("#search-input").value = ""; }
    });

    renderVerse(verseIndex);
    loadSettings();
    (async () => {
      try {
        const media = await dbAction("media", "readonly", (store) => store.get("background"));
        if (media?.blob && !settings.backgroundUrl) {
          mediaObjectUrl = URL.createObjectURL(media.blob);
          showBackground(mediaObjectUrl);
        }
        await loadTracks();
      } catch {
        $("#music-message").textContent = "Browser storage is unavailable; music uploads cannot be saved on this device.";
      }
      const params = new URLSearchParams(location.search);
      const query = params.get("q");
      if (query) search(query, params.get("type") === "image" ? "image" : "web", false);
    })();
  </script>
</body>
</html>`;

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}

export async function searchGoogle(query, type, env, fetchImpl = fetch) {
  const apiKey = env.GOOGLE_API_KEY;
  const engineId = env.GOOGLE_CSE_ID;
  if (!apiKey || !engineId) {
    return jsonResponse({ error: "Search is not configured yet. Add GOOGLE_API_KEY and GOOGLE_CSE_ID to this Worker." }, 503);
  }

  const url = new URL("https://www.googleapis.com/customsearch/v1");
  url.searchParams.set("key", apiKey);
  url.searchParams.set("cx", engineId);
  url.searchParams.set("q", query);
  url.searchParams.set("num", "10");
  if (type === "image") url.searchParams.set("searchType", "image");

  let upstream;
  try {
    upstream = await fetchImpl(url);
  } catch {
    return jsonResponse({ error: "Google Search could not be reached. Please try again." }, 502);
  }
  if (!upstream.ok) {
    return jsonResponse({ error: "Google Search returned an error. Check the Worker API credentials and try again." }, 502);
  }

  let payload;
  try {
    payload = await upstream.json();
  } catch {
    return jsonResponse({ error: "Google Search returned an invalid response." }, 502);
  }
  const items = Array.isArray(payload.items) ? payload.items.map((item) => ({
    title: item.title || "",
    link: item.link || "",
    snippet: item.snippet || "",
    displayLink: item.displayLink || "",
    ...(type === "image" && item.image ? { image: { thumbnailLink: item.image.thumbnailLink || "" } } : {})
  })) : [];
  return jsonResponse({ items });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== "GET") return jsonResponse({ error: "Method not allowed." }, 405);
    if (url.pathname === "/api/search") {
      const query = (url.searchParams.get("q") || "").trim();
      const type = url.searchParams.get("type") || "web";
      if (!query) return jsonResponse({ error: "Enter a search term." }, 400);
      if (query.length > 200) return jsonResponse({ error: "Search terms must be 200 characters or fewer." }, 400);
      if (type !== "web" && type !== "image") return jsonResponse({ error: "Search type must be web or image." }, 400);
      return searchGoogle(query, type, env);
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(html, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300",
          "x-content-type-options": "nosniff",
          "referrer-policy": "strict-origin-when-cross-origin"
        }
      });
    }
    return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
};
