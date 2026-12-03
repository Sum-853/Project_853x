const html = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#11131a">
  <title>The Workplace (by sum)</title>
  <style>
    :root {
      color-scheme: dark;
      --font-main: "Century Gothic", CenturyGothic, AppleGothic, sans-serif;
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
    #backdrop { z-index: -2; background: linear-gradient(#11131a20, #11131a55), url("https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2400&q=85"), radial-gradient(ellipse at 50% 30%, #52536b 0, #222431 42%, #11131a 100%); background-size: cover; background-position: center; }
    #backdrop video, #backdrop img { width: 100%; height: 100%; object-fit: cover; }
    #backdrop iframe { position: absolute; top: 50%; left: 50%; width: max(100vw, 177.78vh); height: max(100vh, 56.25vw); transform: translate(-50%, -50%); border: 0; pointer-events: none; }
    #shade { z-index: -1; background: rgba(5, 7, 12, var(--shade)); transition: background .2s ease; }
    .topbar { position: absolute; z-index: 3; top: 22px; left: 28px; right: 28px; display: flex; justify-content: space-between; align-items: center; }
    .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: #fff; font-weight: 650; letter-spacing: .03em; font-size: .82rem; }
    .brand-byline { color: #ffffffa6; font-size: .68rem; font-weight: 400; letter-spacing: .05em; }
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
    .bookmarks { width: min(680px, 100%); margin: 19px auto 0; }
    .bookmark-heading { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; color: #ffffffc4; font-size: .76rem; letter-spacing: .08em; text-transform: uppercase; }
    .bookmark-add { border: 1px solid #ffffff38; border-radius: 999px; background: #171922a6; color: #fff; padding: 7px 11px; font-size: .75rem; cursor: pointer; }
    .bookmark-list { display: flex; flex-wrap: wrap; gap: 8px; }
    .bookmark-item { display: flex; align-items: center; gap: 7px; padding: 8px 11px; border: 1px solid #ffffff2d; border-radius: 11px; background: #171922a6; backdrop-filter: blur(14px); }
    .bookmark-link { color: #fff; text-decoration: none; font-size: .82rem; }
    .bookmark-link:hover { color: var(--accent); }
    .bookmark-remove { border: 0; background: transparent; color: #ffffff9b; cursor: pointer; font-size: .9rem; padding: 0 2px; }
    .bookmark-empty { color: #ffffff9b; font-size: .8rem; margin: 2px 0; }
    .bookmark-form { display: flex; gap: 8px; margin-top: 10px; }
    .bookmark-form[hidden] { display: none; }
    .bookmark-form input { min-width: 0; flex: 1; padding: 9px 10px; border: 1px solid #ffffff38; border-radius: 9px; color: #fff; background: #171922c9; outline: none; }
    .bookmark-form button { border: 0; border-radius: 9px; background: var(--accent); color: #17131e; padding: 0 13px; font-size: .8rem; font-weight: 650; cursor: pointer; }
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
    .setting input[type="range"] { width: 100%; accent-color: var(--accent); }
    .sound-option { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 5px 12px; }
    .sound-option label { margin: 0; }
    .sound-option input[type="checkbox"] { accent-color: var(--accent); }
    .sound-option input[type="range"] { grid-column: 1 / -1; }
    .sound-status { color: #ffffff9f; font-size: .74rem; line-height: 1.5; margin: 0; }
    .searching { text-align: center; color: #ffffffbb; padding: 16px; }
    @media (max-width: 600px) {
      .topbar { top: 16px; left: 16px; right: 16px; }
      .stage { padding-left: 18px; padding-right: 18px; }
      .stage.has-results { padding-top: 13vh; }
      .result-card { padding: 15px; }
      .result-image { width: 78px; }
      .footer-note { display: none; }
    }
  </style>
</head>
<body>
  <div id="backdrop" aria-hidden="true">
    <iframe src="https://www.youtube-nocookie.com/embed/SnUBb-FAlCY?autoplay=1&amp;mute=1&amp;controls=0&amp;loop=1&amp;playlist=SnUBb-FAlCY&amp;playsinline=1&amp;rel=0&amp;modestbranding=1" title="Background video" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe>
  </div>
  <div id="shade" aria-hidden="true"></div>
  <header class="topbar">
    <a class="brand" href="/" aria-label="The Workplace by sum home"><span class="brand-mark">✳</span><span>The Workplace <span class="brand-byline">(by sum)</span></span></a>
    <div class="top-actions">
      <button class="quiet-button" id="settings-open" type="button">Sound settings</button>
    </div>
  </header>
  <main class="stage" id="stage">
    <div class="welcome" id="welcome">
      <p class="eyebrow">A little space to explore</p>
      <h1>Make room to focus.</h1>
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
      <section class="bookmarks" aria-label="Bookmarks">
        <div class="bookmark-heading"><span>Bookmarks</span><button class="bookmark-add" id="bookmark-add" type="button">＋ Add bookmark</button></div>
        <div class="bookmark-list" id="bookmark-list"></div>
        <form class="bookmark-form" id="bookmark-form" hidden>
          <input id="bookmark-name" type="text" maxlength="40" placeholder="Name" aria-label="Bookmark name" required>
          <input id="bookmark-url" type="url" placeholder="https://example.com" aria-label="Bookmark URL" required>
          <button type="submit">Add</button>
        </form>
        <p class="bookmark-empty" id="bookmark-feedback" aria-live="polite"></p>
      </section>
    </div>
    <section class="results" id="results" aria-live="polite"></section>
  </main>
  <div class="footer-note"><a href="https://www.youtube.com/watch?v=SnUBb-FAlCY" target="_blank" rel="noopener noreferrer">Open background video on YouTube</a></div>
  <div class="drawer-scrim" id="scrim"></div>
  <aside class="settings" id="settings" aria-label="Sound settings" aria-hidden="true">
    <div class="panel-heading"><h2>Sound settings</h2><button class="close-button" id="settings-close" type="button" aria-label="Close sound settings">×</button></div>
    <p class="sound-status" id="sound-status">Choose a sound to build your soundscape. Audio begins after you select an option.</p>
    <div class="setting sound-option"><label for="birds-enabled">Soft bird calls</label><input id="birds-enabled" type="checkbox"><input id="birds-volume" type="range" min="0" max="100" value="28" aria-label="Bird call volume"></div>
    <div class="setting sound-option"><label for="crickets-enabled">Crickets</label><input id="crickets-enabled" type="checkbox"><input id="crickets-volume" type="range" min="0" max="100" value="25" aria-label="Crickets volume"></div>
    <div class="setting sound-option"><label for="wind-enabled">Wind</label><input id="wind-enabled" type="checkbox"><input id="wind-volume" type="range" min="0" max="100" value="30" aria-label="Wind volume"></div>
    <div class="setting sound-option"><label for="jazz-enabled">Relaxed Sense Jazz</label><input id="jazz-enabled" type="checkbox"><input id="jazz-volume" type="range" min="0" max="100" value="35" aria-label="Jazz volume"></div>
    <p class="setting"><small>Bird calls, crickets, and wind are generated in your browser. Jazz streams from FIP Jazz and needs an internet connection.</small></p>
  </aside>
  <audio id="jazz-audio" loop preload="none"></audio>
  <script>
    const $ = (selector) => document.querySelector(selector);
    const soundDefaults = { birds: 28, crickets: 25, wind: 30, jazz: 35 };
    const soundState = { birds: false, crickets: false, wind: false, jazz: false };
    const soundVolumes = { ...soundDefaults };
    const jazzAudio = $("#jazz-audio");
    let mode = "web";
    let searchSequence = 0;
    let audioContext;
    let generatedSounds;
    let birdTimer;

    function safeHttpUrl(value) {
      try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
      } catch {
        return "";
      }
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
    function openSettings(open) {
      $("#settings").classList.toggle("open", open);
      $("#settings").setAttribute("aria-hidden", String(!open));
      $("#scrim").classList.toggle("open", open);
    }
    function saveSoundSettings() {
      try {
        localStorage.setItem("workplace-sound-settings", JSON.stringify(soundVolumes));
      } catch {
        $("#sound-status").textContent = "Sound preferences could not be saved in this browser.";
      }
    }
    function restoreSoundSettings() {
      try {
        const saved = JSON.parse(localStorage.getItem("workplace-sound-settings") || "{}");
        for (const name of Object.keys(soundDefaults)) {
          const value = Number(saved[name]);
          if (Number.isFinite(value)) soundVolumes[name] = Math.max(0, Math.min(100, value));
          $("#" + name + "-volume").value = soundVolumes[name];
        }
      } catch {
        $("#sound-status").textContent = "Saved sound settings could not be read; using the defaults.";
      }
    }
    function createSoundscape() {
      const AudioContextConstructor = window.AudioContext;
      if (!AudioContextConstructor) throw new Error("Web Audio is not supported in this browser.");
      audioContext = new AudioContextConstructor();
      const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let index = 0; index < samples.length; index += 1) samples[index] = Math.random() * 2 - 1;
      function makeNoise(filterType, frequency) {
        const source = audioContext.createBufferSource();
        const filter = audioContext.createBiquadFilter();
        const gain = audioContext.createGain();
        source.buffer = buffer;
        source.loop = true;
        filter.type = filterType;
        filter.frequency.value = frequency;
        source.connect(filter).connect(gain).connect(audioContext.destination);
        source.start();
        return gain;
      }
      const wind = makeNoise("lowpass", 320);
      const cricket = audioContext.createOscillator();
      const cricketGain = audioContext.createGain();
      const cricketPulse = audioContext.createOscillator();
      const pulseDepth = audioContext.createGain();
      const cricketVolume = audioContext.createGain();
      const birdVolume = audioContext.createGain();
      cricket.type = "sine";
      cricket.frequency.value = 4700;
      cricketGain.gain.value = 0.04;
      cricketPulse.type = "square";
      cricketPulse.frequency.value = 5;
      pulseDepth.gain.value = 0.04;
      cricket.connect(cricketGain).connect(cricketVolume).connect(audioContext.destination);
      cricketPulse.connect(pulseDepth).connect(cricketGain.gain);
      cricket.start();
      cricketPulse.start();
      generatedSounds = { wind, crickets: cricketVolume, birds: birdVolume };
      applySoundVolumes();
    }
    function applySoundVolumes() {
      jazzAudio.volume = soundVolumes.jazz / 100 * 0.7;
      if (!generatedSounds) return;
      generatedSounds.crickets.gain.value = soundState.crickets ? soundVolumes.crickets / 100 * 0.4 : 0;
      generatedSounds.wind.gain.value = soundState.wind ? soundVolumes.wind / 100 * 0.2 : 0;
      generatedSounds.birds.gain.value = soundState.birds ? soundVolumes.birds / 100 * 0.06 : 0;
    }
    function playBirdPhrase() {
      if (!audioContext || !generatedSounds || !soundState.birds) return;
      const start = audioContext.currentTime + 0.05;
      for (let note = 0; note < 3; note += 1) {
        const begins = start + note * 0.16;
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        const pitch = 2300 + Math.random() * 900;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(pitch, begins);
        oscillator.frequency.exponentialRampToValueAtTime(pitch * 1.28, begins + 0.08);
        oscillator.frequency.exponentialRampToValueAtTime(pitch * 0.9, begins + 0.2);
        envelope.gain.setValueAtTime(0.0001, begins);
        envelope.gain.exponentialRampToValueAtTime(0.35, begins + 0.02);
        envelope.gain.exponentialRampToValueAtTime(0.0001, begins + 0.22);
        oscillator.connect(envelope).connect(generatedSounds.birds);
        oscillator.start(begins);
        oscillator.stop(begins + 0.23);
      }
    }
    function scheduleBirdPhrase() {
      if (!soundState.birds) return;
      playBirdPhrase();
      birdTimer = window.setTimeout(scheduleBirdPhrase, 2400 + Math.random() * 2200);
    }
    async function setSoundEnabled(name, enabled) {
      soundState[name] = enabled;
      try {
        if (name === "jazz") {
          if (enabled) {
            jazzAudio.src = "https://icecast.radiofrance.fr/fipjazz-hifi.aac";
            applySoundVolumes();
            await jazzAudio.play();
          } else {
            jazzAudio.pause();
          }
        } else {
          if (!audioContext) createSoundscape();
          if (audioContext.state === "suspended") await audioContext.resume();
          if (name === "birds" && enabled) scheduleBirdPhrase();
          if (name === "birds" && !enabled) window.clearTimeout(birdTimer);
          applySoundVolumes();
        }
        $("#sound-status").textContent = "Soundscape controls are ready. Mix any sounds you like.";
      } catch {
        soundState[name] = false;
        $("#" + name + "-enabled").checked = false;
        $("#sound-status").textContent = name === "jazz"
          ? "Jazz stream is unavailable. Check your internet connection and try again."
          : "Audio could not start in this browser.";
      }
    }
    function renderBookmarks() {
      const list = $("#bookmark-list");
      list.replaceChildren();
      let bookmarks = [];
      try {
        const saved = JSON.parse(localStorage.getItem("workplace-bookmarks") || "[]");
        if (Array.isArray(saved)) bookmarks = saved.filter((item) => item && typeof item.name === "string" && safeHttpUrl(item.url));
      } catch {
        $("#bookmark-feedback").textContent = "Saved bookmarks could not be read from browser storage.";
      }
      if (!bookmarks.length) {
        const empty = document.createElement("p");
        empty.className = "bookmark-empty";
        empty.textContent = "Add your favorite sites for quick access.";
        list.append(empty);
      }
      for (const [index, bookmark] of bookmarks.entries()) {
        const item = document.createElement("div");
        item.className = "bookmark-item";
        const link = document.createElement("a");
        link.className = "bookmark-link";
        link.href = safeHttpUrl(bookmark.url);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = bookmark.name;
        const remove = document.createElement("button");
        remove.className = "bookmark-remove";
        remove.type = "button";
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Remove " + bookmark.name);
        remove.addEventListener("click", () => {
          bookmarks.splice(index, 1);
          try {
            localStorage.setItem("workplace-bookmarks", JSON.stringify(bookmarks));
            renderBookmarks();
          } catch {
            $("#bookmark-feedback").textContent = "Bookmark could not be removed from browser storage.";
          }
        });
        item.append(link, remove);
        list.append(item);
      }
    }
    $("#settings-open").addEventListener("click", () => openSettings(true));
    $("#settings-close").addEventListener("click", () => openSettings(false));
    $("#scrim").addEventListener("click", () => openSettings(false));
    $("#bookmark-add").addEventListener("click", () => {
      $("#bookmark-form").hidden = !$("#bookmark-form").hidden;
      if (!$("#bookmark-form").hidden) $("#bookmark-name").focus();
    });
    $("#bookmark-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = $("#bookmark-name").value.trim();
      const url = safeHttpUrl($("#bookmark-url").value.trim());
      if (!name || !url) {
        $("#bookmark-feedback").textContent = "Enter a name and a valid http or https URL.";
        return;
      }
      try {
        const stored = JSON.parse(localStorage.getItem("workplace-bookmarks") || "[]");
        const bookmarks = Array.isArray(stored) ? stored : [];
        if (bookmarks.length >= 50) {
          $("#bookmark-feedback").textContent = "You can save up to 50 bookmarks.";
          return;
        }
        bookmarks.push({ name, url });
        localStorage.setItem("workplace-bookmarks", JSON.stringify(bookmarks));
        $("#bookmark-form").reset();
        $("#bookmark-form").hidden = true;
        $("#bookmark-feedback").textContent = "";
        renderBookmarks();
      } catch {
        $("#bookmark-feedback").textContent = "Bookmark could not be saved in browser storage.";
      }
    });
    for (const name of Object.keys(soundDefaults)) {
      $("#" + name + "-enabled").addEventListener("change", (event) => setSoundEnabled(name, event.target.checked));
      $("#" + name + "-volume").addEventListener("input", (event) => {
        soundVolumes[name] = Number(event.target.value);
        saveSoundSettings();
        applySoundVolumes();
      });
    }
    window.addEventListener("popstate", () => {
      const params = new URLSearchParams(location.search);
      if (params.get("q")) search(params.get("q"), params.get("type") === "image" ? "image" : "web", false);
      else { $("#stage").classList.remove("has-results"); $("#welcome").hidden = false; $("#results").replaceChildren(); $("#search-input").value = ""; }
    });

    restoreSoundSettings();
    renderBookmarks();
    const params = new URLSearchParams(location.search);
    const query = params.get("q");
    if (query) search(query, params.get("type") === "image" ? "image" : "web", false);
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
