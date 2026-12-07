/* =========================================================
   TRINITY · SWEET 19 · 08.12.2026 · with love from Ayanda
   Pure vanilla. No frameworks.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- CONFIG ---------------- */
  const CONFIG = {
    // 08 December 2026, 00:00 SAST (UTC+2) === 07 December 2026, 22:00 UTC
    target: Date.UTC(2026, 11, 7, 22, 0, 0),
    previewCode: '0812',
    audioDir: 'audio/',
    clipsDir: 'clips/',
    favourites: /doja\s*cat|daniel\s*caesar/i,

    /* Songs are found automatically, in this order:
       1) audio/playlist.json  -> ["Doja Cat - Streets.m4a", ...]
       2) the server's folder listing of /audio/ (Live Server, http-server, python, Apache...)
       3) this list. Name files "Artist - Title.m4a". Edit freely. */
    tracks: [
      'Doja Cat - Streets.m4a',
      'Doja Cat - Say So.m4a',
      'Doja Cat - Agora Hills.m4a',
      'Daniel Caesar - Best Part.m4a',
      'Daniel Caesar - Get You.m4a',
      'Daniel Caesar - Japanese Denim.m4a'
    ],

    clips: [
      'TikSnap-athvsp-7660445376012455181.mp4',
      'TikSnap-bvysht-7434882378796895521.mp4',
      'TikSnap-fallingslowli-7500280155642940679.mp4',
      'TikSnap-foulplayy-7647620156277165314.mp4',
      'TikSnap-heshterhazy-7674710087918751006 (1).mp4',
      'TikSnap-hopelessfilms-7532290775992864031.mp4',
      'TikSnap-j4iaep-7643068602744098080.mp4',
      'TikSnap-jcezxv-7586581640818773270 (1).mp4',
      'TikSnap-jeditzae-7503976712150011166.mp4',
      'TikSnap-lascuidadosas-7519509713227140360.mp4',
      'TikSnap-letterstodani-7661776045770591506.mp4',
      'TikSnap-lovethelegobatmanmovie-7616744668411268365.mp4',
      'TikSnap-lxvrs_0-7640142758879055136.mp4',
      'TikSnap-mangashark5-7707106347032005919.mp4',
      'TikSnap-n1koamv-7463489292673846546.mp4',
      'TikSnap-nevereallythere-7691080411954416902.mp4',
      'TikSnap-qulodess-7675394251542301972.mp4',
      'TikSnap-rueiary-7645400767628643598.mp4',
      'TikSnap-short_moviees1-7648623163961543957.mp4',
      'TikSnap-star_tingwithlov-7695712525718965511.mp4',
      'TikSnap-star_tingwithlov-7697538019447852306.mp4',
      'TikSnap-star_tingwithlov-7702113621190495495.mp4',
      'TikSnap-star_tingwithlov-7708402293955169588.mp4',
      'TikSnap-star_tingwithlov-7715501509076897025.mp4',
      'TikSnap-user01289448-7712704141310659854.mp4',
      'TikSnap-worldofwomenn-7499280337495674118.mp4',
      'TikSnap-xennzv1-7678030511301840159.mp4',
      'TikSnap-yktvrylee-7657433023159291167.mp4'
    ],
    candles: 19,

    /* The scroll palette. Each [data-mood] section blends into the next. */
    moods: [
      { name: 'A night made for you',          bg: '#140E22', bg2: '#1F1633', ink: '#F4ECFF', muted: '#B6A8CF', gold: '#F1C27D', gold2: '#E3A962', rose: '#C9A7FF', rose2: '#8B6BD6', glass: 'rgba(34,24,52,.52)', line: 'rgba(241,194,125,.24)', petals: .35 },
      { name: 'There is something about you…', bg: '#1D1129', bg2: '#2D1A3D', ink: '#FAEEFB', muted: '#C8B0D0', gold: '#F2C6A0', gold2: '#E2A57E', rose: '#E7A9DA', rose2: '#A86BBA', glass: 'rgba(46,26,60,.5)',  line: 'rgba(242,198,160,.26)', petals: .6 },
      { name: 'A collection of moments',       bg: '#24132B', bg2: '#3A1E3A', ink: '#FFF0F4', muted: '#D4B2C2', gold: '#EBB993', gold2: '#D89A72', rose: '#F4A9C2', rose2: '#C26C90', glass: 'rgba(58,30,58,.5)',  line: 'rgba(235,185,147,.28)', petals: .75 },
      { name: "And then there's you",          bg: '#2A1421', bg2: '#432232', ink: '#FFF4EF', muted: '#DEB8BC', gold: '#F2D3A8', gold2: '#DDB383', rose: '#F0A4B2', rose2: '#BA667C', glass: 'rgba(67,34,50,.5)',  line: 'rgba(242,211,168,.3)',  petals: 1 },
      { name: 'Someday, hopefully',            bg: '#190F25', bg2: '#2B1A38', ink: '#F7EEFF', muted: '#C3B1D4', gold: '#F3DAA8', gold2: '#DDBC84', rose: '#DCA9EC', rose2: '#9F73CB', glass: 'rgba(43,26,56,.52)', line: 'rgba(243,218,168,.26)', petals: .7 }
    ],

    moments: {
      captions: ['midnight moods', 'soft hours', 'golden light', 'a little bit of magic', 'the kind of love in films', 'far away, but close', 'slow dancing energy', 'us, someday'],
      notes: [
        { q: "I wonder how many adventures we haven't even imagined yet.", s: 'a thought, somewhere past midnight' },
        { q: 'Every one of these made me think of you. A few of them made me think of us.', s: 'from A.' }
      ]
    }
  };

  /* ---------------- HELPERS ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const pad = (n) => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (s) => { if (!isFinite(s) || s < 0) return '0:00'; const m = Math.floor(s / 60); return `${m}:${pad(Math.floor(s % 60))}`; };
  const clipSrc = (f) => CONFIG.clipsDir + encodeURIComponent(f);
  const vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (_) {} };

  /* =========================================================
     ATMOSPHERE · petals, floating lights, sparkles (one canvas)
     ========================================================= */
  const Atmos = (() => {
    const cv = $('#atmos');
    const noop = { setMode() {}, setPetals() {} };
    if (!cv || reduceMotion || !cv.getContext) return noop;
    const ctx = cv.getContext('2d');
    const small = window.innerWidth < 640;
    const low = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 2;
    const k = low ? 0.65 : 1;
    let W = 0, H = 0, dpr = 1, mode = 'night', petalAmt = 0, petalTarget = 0, raf = 0, last = 0, t = 0;

    const sprite = (sz, draw) => { const c = document.createElement('canvas'); c.width = c.height = sz; draw(c.getContext('2d'), sz); return c; };
    const PETAL_COLS = [['#FFE0EA', '#F4A9C2'], ['#F9C9DC', '#DC8BB8'], ['#EBDCFF', '#B892FF'], ['#DCC0F7', '#9E73D6'], ['#FFD9E4', '#E99AB8'], ['#F3E3FF', '#C9A7FF']];
    const petalSprites = PETAL_COLS.map(([c1, c2]) => sprite(64, (g, s) => {
      const gr = g.createLinearGradient(0, 0, s, s); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr; g.beginPath(); g.moveTo(s / 2, s * .04);
      g.bezierCurveTo(s * .98, s * .26, s * .84, s * .8, s / 2, s * .97);
      g.bezierCurveTo(s * .16, s * .8, s * .02, s * .26, s / 2, s * .04); g.fill();
      g.globalAlpha = .4; g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.beginPath();
      g.moveTo(s / 2, s * .16); g.quadraticCurveTo(s * .56, s * .52, s / 2, s * .88); g.stroke();
    }));
    const glow = (r, gg, b) => sprite(64, (g, s) => {
      const rg = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      rg.addColorStop(0, `rgba(${r},${gg},${b},1)`); rg.addColorStop(.3, `rgba(${r},${gg},${b},.4)`); rg.addColorStop(1, `rgba(${r},${gg},${b},0)`);
      g.fillStyle = rg; g.fillRect(0, 0, s, s);
    });
    const lightSprites = [glow(255, 226, 180), glow(222, 196, 255), glow(255, 196, 218)];
    const star = sprite(32, (g, s) => {
      const c = s / 2; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(c, 0);
      g.quadraticCurveTo(c, c, s, c); g.quadraticCurveTo(c, c, c, s); g.quadraticCurveTo(c, c, 0, c); g.quadraticCurveTo(c, c, c, 0); g.fill();
    });

    const rnd = (a, b) => a + Math.random() * (b - a);
    const nP = Math.round((small ? 18 : 32) * k), nL = Math.round((small ? 9 : 15) * k), nS = Math.round((small ? 18 : 30) * k);
    const petals = [], lights = [], stars = [];
    const newPetal = (p, top) => Object.assign(p, {
      x: rnd(-20, W + 20), y: top ? rnd(-H, -20) : rnd(-20, H), s: rnd(10, small ? 18 : 22), vy: rnd(22, 48), sway: rnd(14, 36),
      ph: rnd(0, 6.28), sp: rnd(.6, 1.4), rot: rnd(0, 6.28), vr: rnd(-.9, .9), flip: rnd(0, 6.28), fs: rnd(1, 2.4),
      img: petalSprites[(Math.random() * petalSprites.length) | 0], a: rnd(.55, .9), on: false
    });
    const newLight = (l, bottom) => Object.assign(l, {
      x: rnd(0, W), y: bottom ? H + rnd(20, 120) : rnd(0, H), s: rnd(18, small ? 54 : 80), vy: rnd(6, 16), dx: rnd(-6, 6),
      ph: rnd(0, 6.28), sp: rnd(.4, 1), a: rnd(.16, .42), img: lightSprites[(Math.random() * lightSprites.length) | 0]
    });
    const newStar = (st) => Object.assign(st, { x: rnd(0, W), y: rnd(0, H), s: rnd(5, 11), ph: rnd(0, 6.28), sp: rnd(.6, 1.8), a: rnd(.5, 1) });

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    size();
    for (let i = 0; i < nP; i++) petals.push(newPetal({}, false));
    for (let i = 0; i < nL; i++) lights.push(newLight({}, false));
    for (let i = 0; i < nS; i++) stars.push(newStar({}));
    let rT = 0;
    window.addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { const ow = W, oh = H; size(); if (Math.abs(ow - W) > 80) stars.forEach(newStar); if (oh !== H) {} }, 150); }, { passive: true });

    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - (last || now)) / 1000);
      if (now - last < 15) return; // ~60fps cap
      last = now; t += dt;
      petalAmt += (petalTarget - petalAmt) * Math.min(1, dt * 1.5);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // floating lights
      ctx.globalCompositeOperation = 'lighter';
      for (const l of lights) {
        l.y -= l.vy * dt; l.x += l.dx * dt; l.ph += l.sp * dt;
        if (l.y < -l.s * 2) newLight(l, true);
        ctx.globalAlpha = l.a * (.65 + .35 * Math.sin(l.ph));
        ctx.drawImage(l.img, l.x - l.s, l.y - l.s, l.s * 2, l.s * 2);
      }
      // sparkles
      for (const st of stars) {
        st.ph += st.sp * dt;
        const v = Math.sin(st.ph); if (v <= .2) continue;
        const a = Math.pow((v - .2) / .8, 3) * st.a; const sz = st.s * (.6 + .4 * a);
        ctx.globalAlpha = a; ctx.drawImage(star, st.x - sz / 2, st.y - sz / 2, sz, sz);
      }
      ctx.globalCompositeOperation = 'source-over';
      // petals
      const active = Math.round(nP * petalAmt);
      for (let i = 0; i < nP; i++) {
        const p = petals[i];
        if (i >= active && !p.on) continue;
        if (!p.on) { newPetal(p, true); p.on = true; }
        p.ph += p.sp * dt; p.flip += p.fs * dt; p.rot += p.vr * dt;
        p.y += p.vy * dt; p.x += Math.sin(p.ph) * p.sway * dt + 6 * dt;
        if (p.y > H + 30) { if (i >= active) { p.on = false; continue; } newPetal(p, true); }
        const fx = Math.cos(p.flip);
        ctx.globalAlpha = p.a;
        ctx.setTransform(dpr * fx * Math.cos(p.rot), dpr * fx * Math.sin(p.rot), -dpr * Math.sin(p.rot), dpr * Math.cos(p.rot), p.x * dpr, p.y * dpr);
        ctx.drawImage(p.img, -p.s / 2, -p.s * .6, p.s, p.s * 1.2);
      }
      ctx.globalAlpha = 1;
    }
    const start = () => { if (!raf && mode !== 'off' && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
    return {
      setMode(m) { mode = m; if (m === 'off') { stop(); ctx.clearRect(0, 0, cv.width, cv.height); } else { if (m === 'night') petalTarget = 0; start(); } },
      setPetals(v) { petalTarget = v; }
    };
  })();

  /* =========================================================
     MUSIC
     ========================================================= */
  const audio = $('#audio');
  const Music = {
    list: [], order: [], pos: -1, shuffle: true, started: false, ready: null, errors: 0,
    baseVol: 0.8, fadeRaf: 0, ducked: false, soft: false,

    parse(file) {
      let name = file.split('/').pop();
      try { name = decodeURIComponent(name); } catch (_) {}
      const clean = name.replace(/\.(m4a|mp3|aac|ogg|wav)$/i, '').replace(/_/g, ' ').trim();
      const i = clean.indexOf(' - ');
      const artist = i > -1 ? clean.slice(0, i).trim() : 'For Trinity';
      const title = i > -1 ? clean.slice(i + 3).trim() : clean;
      return { file: name, artist, title, src: CONFIG.audioDir + encodeURIComponent(name) };
    },

    async discover() {
      const ok = (f) => /\.(m4a|mp3|aac)$/i.test(f);
      // 1) playlist.json
      try {
        const r = await fetch(CONFIG.audioDir + 'playlist.json', { cache: 'no-store' });
        if (r.ok) { const j = await r.json(); const arr = (Array.isArray(j) ? j : j.tracks || []).filter(ok); if (arr.length) return arr; }
      } catch (_) {}
      // 2) directory listing
      try {
        const r = await fetch(CONFIG.audioDir, { cache: 'no-store' });
        if (r.ok) {
          const html = await r.text();
          const found = new Set();
          const re = /href\s*=\s*["']([^"']+?\.(?:m4a|mp3|aac))["']/gi;
          let m; while ((m = re.exec(html))) found.add(m[1].split('/').pop());
          if (found.size) return Array.from(found);
        }
      } catch (_) {}
      // 3) fallback list
      return CONFIG.tracks.filter(ok);
    },

    load() {
      if (!this.ready) {
        this.ready = this.discover().then((files) => {
          const seen = new Set();
          this.list = files.map((f) => this.parse(f)).filter((t) => (seen.has(t.file) ? false : seen.add(t.file)));
          this.buildOrder();
          UI.renderTracklist();
          return this.list;
        });
      }
      return this.ready;
    },

    buildOrder(firstIdx) {
      const idx = this.list.map((_, i) => i);
      if (firstIdx == null) {
        const favs = idx.filter((i) => CONFIG.favourites.test(this.list[i].artist + ' ' + this.list[i].title));
        const pool = favs.length ? favs : idx;
        firstIdx = pool[(Math.random() * pool.length) | 0];
      }
      if (firstIdx == null) { this.order = []; return; }
      const rest = idx.filter((i) => i !== firstIdx);
      this.order = [firstIdx].concat(this.shuffle ? shuffle(rest) : rest);
    },

    // Called synchronously inside the "Yes, that's me" tap so iOS/Android allow audio.
    start() {
      if (this.started) return;
      this.started = true;
      if (this.list.length) {
        this.playPos(0, true);
      } else {
        this.unlock();
        this.load().then(() => { if (this.list.length) this.playPos(0, true); });
      }
      UI.showDock();
    },

    unlock() {
      // Prime the element with a tiny silent WAV within the user gesture.
      try {
        const sr = 8000, n = 800, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
        const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
        w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
        v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
        w(36, 'data'); v.setUint32(40, n * 2, true);
        audio.src = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
        const p = audio.play(); if (p && p.catch) p.catch(() => {});
      } catch (_) {}
    },

    playPos(pos, fadeIn) {
      if (!this.order.length) return;
      this.pos = (pos + this.order.length) % this.order.length;
      const t = this.list[this.order[this.pos]];
      audio.src = t.src;
      audio.volume = fadeIn ? 0 : this.targetVol();
      const p = audio.play();
      if (p && p.catch) p.catch(() => { body.classList.remove('playing'); body.classList.add('paused'); UI.syncPlay(); });
      if (fadeIn) this.fadeTo(this.targetVol(), 2600);
      UI.setTrack(t);
    },

    targetVol() { return this.baseVol * (this.ducked ? 0.12 : this.soft ? 0.5 : 1); },
    setSoft(on) { if (this.soft === on) return; this.soft = on; if (this.started && !audio.paused) this.fadeTo(this.targetVol(), 2200); },

    fadeTo(to, ms) {
      cancelAnimationFrame(this.fadeRaf);
      const from = audio.volume, t0 = performance.now();
      const step = (now) => {
        const k = clamp((now - t0) / ms, 0, 1);
        const e = k * k * (3 - 2 * k);
        try { audio.volume = from + (to - from) * e; } catch (_) {}
        if (k < 1) this.fadeRaf = requestAnimationFrame(step);
      };
      this.fadeRaf = requestAnimationFrame(step);
    },

    duck(on) { this.ducked = on; this.fadeTo(this.targetVol(), 600); },

    toggle() {
      if (!this.started) { this.start(); return; }
      if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(() => {}); this.fadeTo(this.targetVol(), 500); }
      else audio.pause();
    },
    next() { if (!this.started) return this.start(); this.errors = 0; this.playPos(this.pos + 1, false); },
    prev() {
      if (!this.started) return this.start();
      if (audio.currentTime > 4) { audio.currentTime = 0; return; }
      this.playPos(this.pos - 1, false);
    },
    playIndex(i) {
      if (!this.started) this.started = true;
      const at = this.order.indexOf(i);
      if (at > -1) this.playPos(at, false); else { this.buildOrder(i); this.playPos(0, false); }
      UI.showDock();
    },
    setShuffle(on) {
      this.shuffle = on;
      const cur = this.order[this.pos];
      if (cur == null) { this.buildOrder(); return; }
      const rest = this.list.map((_, i) => i).filter((i) => i !== cur);
      this.order = [cur].concat(on ? shuffle(rest) : rest);
      this.pos = 0;
    }
  };

  audio.addEventListener('ended', () => Music.next());
  audio.addEventListener('error', () => {
    if (!Music.started || !audio.src || audio.src.startsWith('blob:')) return;
    if (++Music.errors > Music.list.length) { UI.setDockMessage('Add songs to the audio folder ♡'); return; }
    setTimeout(() => Music.playPos(Music.pos + 1, false), 250);
  });
  audio.addEventListener('playing', () => {
    if (audio.src.startsWith('blob:')) return;
    Music.errors = 0;
    body.classList.add('playing'); body.classList.remove('paused');
    UI.syncPlay(); UI.toastIfNew();
  });
  audio.addEventListener('pause', () => { body.classList.remove('playing'); body.classList.add('paused'); UI.syncPlay(); });
  audio.addEventListener('loadedmetadata', () => { $('#tDur').textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', () => UI.progress());

  /* ---------------- MUSIC UI ---------------- */
  const UI = {
    toastTimer: 0, toastedSrc: '', seeking: false,
    dock: $('#dock'), toast: $('#toast'),

    showDock() { this.dock.classList.add('show'); },
    setTrack(t) {
      $('#dockTitle').textContent = t.title;
      $('#dockArtist').textContent = t.artist;
      $$('#tracklist li').forEach((li) => li.classList.toggle('current', +li.dataset.i === Music.order[Music.pos]));
      if ('mediaSession' in navigator) {
        try {
          navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: 'Sweet 19 · For Trinity · 08.12.2026' });
          navigator.mediaSession.setActionHandler('nexttrack', () => Music.next());
          navigator.mediaSession.setActionHandler('previoustrack', () => Music.prev());
          navigator.mediaSession.setActionHandler('play', () => Music.toggle());
          navigator.mediaSession.setActionHandler('pause', () => Music.toggle());
        } catch (_) {}
      }
    },
    setDockMessage(msg) { $('#dockTitle').textContent = msg; $('#dockArtist').textContent = 'audio/Artist - Title.m4a'; },
    toastIfNew() {
      if (this.toastedSrc === audio.src) return;
      this.toastedSrc = audio.src;
      const t = Music.list[Music.order[Music.pos]]; if (!t) return;
      $('#toastTitle').textContent = t.title;
      $('#toastArtist').textContent = t.artist;
      this.toast.classList.add('show');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => this.toast.classList.remove('show'), 4800);
    },
    syncPlay() {
      const playing = !audio.paused;
      $('#playIcon').setAttribute('href', playing ? '#i-pause' : '#i-play');
      $('#playBtn').setAttribute('aria-label', playing ? 'Pause' : 'Play');
    },
    progress() {
      const d = audio.duration, c = audio.currentTime;
      const k = d ? c / d : 0;
      $('#dockLine').style.transform = `scaleX(${k})`;
      if (!this.seeking && !$('#dockPanel').hidden) {
        const s = $('#seek'); s.value = Math.round(k * 1000); s.style.setProperty('--p', (k * 100) + '%');
        $('#tCur').textContent = fmt(c);
      }
    },
    renderTracklist() {
      const ol = $('#tracklist');
      $('#trackCount').textContent = Music.list.length;
      if (!Music.list.length) { ol.innerHTML = '<li class="tracklist-empty">Drop .m4a files into ./audio/ as "Artist - Title.m4a" ♡</li>'; return; }
      ol.innerHTML = Music.list.map((t, i) =>
        `<li data-i="${i}"><button type="button"><span class="n">${pad(i + 1)}</span><span class="t"><b></b><span></span></span></button></li>`).join('');
      $$('li', ol).forEach((li, i) => {
        $('b', li).textContent = Music.list[i].title;
        $('.t span', li).textContent = Music.list[i].artist;
        $('button', li).addEventListener('click', () => Music.playIndex(i));
      });
    }
  };

  $('#playBtn').addEventListener('click', () => Music.toggle());
  $('#nextBtn').addEventListener('click', () => Music.next());
  $('#prevBtn').addEventListener('click', () => Music.prev());
  $('#expandBtn').addEventListener('click', () => {
    const panel = $('#dockPanel');
    const open = panel.hidden;
    panel.hidden = !open;
    UI.dock.classList.toggle('open', open);
    $('#expandBtn').setAttribute('aria-expanded', String(open));
    $('#expandBtn').setAttribute('aria-label', open ? 'Close playlist' : 'Open playlist');
    if (open) { UI.progress(); const cur = $('#tracklist li.current'); cur && cur.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  });
  $('#shuffleBtn').addEventListener('click', (e) => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', String(on));
    Music.setShuffle(on);
  });
  const seek = $('#seek');
  seek.addEventListener('input', () => { UI.seeking = true; seek.style.setProperty('--p', (seek.value / 10) + '%'); $('#tCur').textContent = fmt((seek.value / 1000) * (audio.duration || 0)); });
  seek.addEventListener('change', () => { if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration; UI.seeking = false; });
  document.addEventListener('click', (e) => {
    if (UI.dock.classList.contains('open') && !UI.dock.contains(e.target)) $('#expandBtn').click();
  });
  UI.toast.addEventListener('click', () => UI.toast.classList.remove('show'));

  Music.load(); // discover songs right away so the first tap can play instantly

  /* =========================================================
     GATE + COUNTDOWN
     ========================================================= */
  const State = { phase: 'gate' }; // gate -> countdown -> cinema -> site
  const gateCard = $('#gateCard');
  const cdCard = $('#countdownCard');
  const remaining = () => CONFIG.target - Date.now();

  $('#yesBtn').addEventListener('click', () => {
    Music.start();
    vibrate(12);
    gateCard.classList.add('leaving');
    setTimeout(() => {
      gateCard.hidden = true;
      if (remaining() <= 0) startCinema();
      else { State.phase = 'countdown'; cdCard.hidden = false; tick(); }
    }, 650);
  });

  let lastVals = {};
  function tick() {
    if (State.phase !== 'countdown') return;
    const ms = remaining();
    if (ms <= 0) { setCountdown(0); setTimeout(startCinema, 600); return; }
    setCountdown(ms);
    setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  }
  function setCountdown(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const vals = { cdDays: Math.floor(s / 86400), cdHours: Math.floor(s / 3600) % 24, cdMins: Math.floor(s / 60) % 60, cdSecs: s % 60 };
    for (const id in vals) {
      if (lastVals[id] === vals[id]) continue;
      const el = document.getElementById(id);
      el.textContent = pad(vals[id]);
      if (!reduceMotion) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
    }
    lastVals = vals;
  }
  // Re-sync instantly when the tab comes back (phones throttle timers in the background)
  document.addEventListener('visibilitychange', () => { if (!document.hidden && State.phase === 'countdown') tick(); });

  /* Preview access */
  const pvTrigger = $('#previewTrigger'), pvPanel = $('#previewPanel'), pvInput = $('#previewCode'), pvErr = $('#previewError');
  pvTrigger.addEventListener('click', () => {
    const open = pvPanel.hidden;
    pvPanel.hidden = !open;
    pvTrigger.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => pvInput.focus(), 50);
  });
  pvPanel.addEventListener('submit', (e) => {
    e.preventDefault();
    if (pvInput.value.trim() === CONFIG.previewCode) {
      pvErr.textContent = '';
      Music.start();
      pvPanel.hidden = true;
      startCinema();
    } else {
      pvErr.textContent = 'Not quite. Patience, love ♡';
      pvPanel.classList.remove('shake'); void pvPanel.offsetWidth; pvPanel.classList.add('shake');
      vibrate([30, 40, 30]);
    }
  });
  // Deep link: ?preview=0812
  const qp = new URLSearchParams(location.search).get('preview');
  if (qp === CONFIG.previewCode) { pvPanel.hidden = false; pvInput.value = qp; }

  /* =========================================================
     CINEMA · VIDEO WALL
     ========================================================= */
  const cinema = $('#cinema'), wall = $('#wall');
  let cinemaTimers = [];
  let cinemaDone = false;

  function startCinema() {
    if (State.phase === 'cinema' || State.phase === 'site') return;
    State.phase = 'cinema';
    $('#gate').classList.add('leaving');
    setTimeout(() => Atmos.setMode('off'), 1200);
    setTimeout(() => { $('#gate').hidden = true; }, 1200);

    const w = window.innerWidth, h = window.innerHeight;
    const portrait = h > w;
    const cols = w < 640 ? 3 : w < 1100 ? 4 : 5;
    const rows = portrait ? (w < 640 ? 3 : 3) : 2;
    const count = cols * rows;
    const stagger = reduceMotion ? 250 : 950;
    const intro = reduceMotion ? 600 : 2600;
    const hold = reduceMotion ? 1200 : 4200;
    const total = intro + count * stagger + hold;

    wall.style.setProperty('--cols', cols);
    cinema.style.setProperty('--pan', (total / 1000 + 1) + 's');
    const picks = shuffle(CONFIG.clips).slice(0, count);
    wall.innerHTML = '';
    const tiles = picks.map((f) => {
      const t = document.createElement('div');
      t.className = 'tile';
      const v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
      v.preload = 'none';
      v.dataset.src = clipSrc(f);
      t.appendChild(v); wall.appendChild(t);
      return t;
    });

    cinema.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => cinema.classList.add('on')));

    // Staggered buffering: each clip only starts loading at its turn.
    tiles.forEach((t, i) => {
      cinemaTimers.push(setTimeout(() => {
        const v = $('video', t);
        v.src = v.dataset.src;
        const go = () => { t.classList.add('on'); const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        v.addEventListener('loadeddata', go, { once: true });
        v.addEventListener('error', () => t.classList.add('on'), { once: true });
        // show the tile anyway if the network is slow
        setTimeout(() => t.classList.add('on'), 1600);
        v.load();
      }, intro + i * stagger));
    });

    cinemaTimers.push(setTimeout(showBanner, total));
  }

  function showBanner() {
    if (cinemaDone) return;
    cinemaDone = true;
    cinemaTimers.forEach(clearTimeout); cinemaTimers = [];
    $$('.tile', wall).forEach((t) => t.classList.add('on'));
    wall.classList.add('dim');
    cinema.classList.add('banner-on');
    $('#banner').setAttribute('aria-hidden', 'false');
    burst(90, 0.5, 0.35);
    vibrate([20, 60, 20]);
    setTimeout(() => $('#enterWorld').focus({ preventScroll: true }), 900);
  }

  $('#skipIntro').addEventListener('click', showBanner);
  $('#enterWorld').addEventListener('click', enterSite);

  /* =========================================================
     BLOOM · THE HOMEPAGE
     ========================================================= */
  function enterSite() {
    if (State.phase === 'site') return;
    State.phase = 'site';
    body.classList.add('bloom', 'live-palette');
    Atmos.setMode('bloom');
    cinema.classList.add('leaving');
    const site = $('#site');
    site.hidden = false;
    window.scrollTo(0, 0);
    body.classList.remove('is-locked');
    requestAnimationFrame(() => site.classList.add('on'));
    setTimeout(() => {
      $$('video', wall).forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
      cinema.hidden = true; wall.innerHTML = '';
    }, 1500);
    initSite();
  }

  let siteReady = false;
  function initSite() {
    if (siteReady) return; siteReady = true;
    initMoments(); initReel(); initReveal(); initScroll(); initPalette(); initSoftMusic(); initHeroClip(); initPostcards(); initLetter(); initSomeday(); initCake();
  }

  /* Reveal on scroll */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    // gentle stagger for siblings
    els.forEach((e) => {
      const sib = e.parentElement ? $$(':scope > .reveal', e.parentElement) : [];
      const i = sib.indexOf(e);
      if (i > 0) e.style.setProperty('--rd', (Math.min(i, 4) * 0.09) + 's');
      io.observe(e);
    });
  }

  /* Nav + reading progress (rAF throttled) */
  function initScroll() {
    const nav = $('#nav'), bar = $('#progress');
    let queued = false;
    const update = () => {
      queued = false;
      const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      nav.classList.toggle('scrolled', y > 30);
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      paletteUpdate();
    };
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* =========================================================
     SCROLL PALETTE · the colours drift as she scrolls
     ========================================================= */
  const hexRgba = (c) => {
    if (c[0] === '#') { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1]; }
    const m = c.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] == null ? 1 : m[3]];
  };
  const PAL_KEYS = [['bg', '--bg'], ['bg2', '--bg-2'], ['ink', '--ink'], ['muted', '--muted'], ['gold', '--gold'], ['gold2', '--gold-2'], ['rose', '--rose'], ['rose2', '--rose-2'], ['glass', '--glass'], ['line', '--line']];
  const MOODS = CONFIG.moods.map((m) => { const o = { name: m.name, petals: m.petals }; PAL_KEYS.forEach(([k]) => { o[k] = hexRgba(m[k]); }); return o; });
  const mixC = (a, b, t) => { const r = a.map((v, i) => v + (b[i] - v) * t); return `rgba(${r[0] | 0},${r[1] | 0},${r[2] | 0},${+r[3].toFixed(3)})`; };
  const toHex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

  let paletteUpdate = () => {};
  function initPalette() {
    const secs = $$('[data-mood]');
    const meta = $('meta[name="theme-color"]');
    const chip = $('#navMood'), chipNo = $('#navMoodNo'), chipName = $('#navMoodName');
    const hero19 = $('.hero-19');
    let lastKey = '', lastMood = -1, metaT = 0;
    paletteUpdate = () => {
      const anchor = window.innerHeight * 0.55;
      let i = -1; const centers = [];
      for (let j = 0; j < secs.length; j++) {
        const r = secs[j].getBoundingClientRect();
        centers.push(r.top + r.height / 2);
        if (centers[j] <= anchor) i = j;
      }
      let a, b, t;
      if (i < 0) { a = b = +secs[0].dataset.mood; t = 0; }
      else if (i >= secs.length - 1) { a = b = +secs[secs.length - 1].dataset.mood; t = 0; }
      else { a = +secs[i].dataset.mood; b = +secs[i + 1].dataset.mood; t = clamp((anchor - centers[i]) / (centers[i + 1] - centers[i]), 0, 1); }
      if (a === b) t = 0;
      t = t * t * (3 - 2 * t);
      const tq = Math.round(t * 48) / 48;
      const key = a + '|' + b + '|' + tq;
      if (hero19 && window.scrollY < window.innerHeight * 1.2) hero19.style.setProperty('--hy', (window.scrollY * 0.25).toFixed(1));
      if (key === lastKey) return;
      lastKey = key;
      const A = MOODS[a], B = MOODS[b];
      PAL_KEYS.forEach(([k, v]) => body.style.setProperty(v, mixC(A[k], B[k], tq)));
      Atmos.setPetals(A.petals + (B.petals - A.petals) * tq);
      clearTimeout(metaT);
      metaT = setTimeout(() => meta.setAttribute('content', toHex(A.bg.map((v, n) => v + (B.bg[n] - v) * tq))), 120);
      const dom = tq < .5 ? a : b;
      if (dom !== lastMood) {
        const first = lastMood === -1; lastMood = dom;
        const set = () => { chipNo.textContent = pad(dom + 1); chipName.textContent = MOODS[dom].name; chip.classList.remove('swap'); };
        if (first) set(); else { chip.classList.add('swap'); setTimeout(set, 260); }
      }
    };
    paletteUpdate();
    window.addEventListener('resize', () => { paletteUpdate(); }, { passive: true });
  }

  /* The music softens in the romantic chapter */
  function initSoftMusic() {
    const us = $('#us');
    if (!us || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(([en]) => Music.setSoft(en.isIntersecting), { threshold: 0.2 }).observe(us);
  }

  /* Lazy load + visible-only autoplay for any clip cards */
  function lazyClips(cards, playRatio) {
    if (!('IntersectionObserver' in window)) return;
    const loader = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const v = $('video', en.target);
        if (!v.src) {
          v.preload = 'metadata';
          v.src = v.dataset.src + '#t=0.1';
          v.addEventListener('loadeddata', () => v.classList.add('ready'), { once: true });
        }
        loader.unobserve(en.target);
      });
    }, { root: null, rootMargin: '300px 400px' });
    const player = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const v = $('video', en.target);
        if (en.intersectionRatio >= playRatio && v.src) { const p = v.play(); p && p.catch && p.catch(() => {}); }
        else v.pause();
      });
    }, { threshold: [0, playRatio, 1] });
    cards.forEach((c) => { loader.observe(c); player.observe(c); });
  }

  /* 03 · A collection of moments: staggered clip cards with notes between */
  function initMoments() {
    const flow = $('#momentsFlow');
    if (!flow) return;
    const caps = CONFIG.moments.captions, notes = CONFIG.moments.notes;
    const rows = [[0, 1], [2, 3, 4], [5, 6, 7]].map((r) => r.filter((i) => i < reelOrder.length)).filter((r) => r.length);
    const cards = [];
    rows.forEach((r, ri) => {
      const row = document.createElement('div');
      row.className = 'm-row' + (r.length === 3 ? ' three' : '');
      r.forEach((i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'm-card reveal';
        b.setAttribute('aria-label', `Watch moment ${i + 1}: ${caps[i] || ''}`);
        b.innerHTML = `<span class="m-frame"><video muted playsinline loop preload="none"></video><span class="m-no">Nº ${pad(i + 1)}</span><span class="clip-play" aria-hidden="true"><svg><use href="#i-play"/></svg></span></span><span class="m-cap"></span>`;
        $('.m-cap', b).textContent = caps[i] || '';
        const v = $('video', b); v.muted = true; v.dataset.src = clipSrc(reelOrder[i]);
        b.addEventListener('click', () => openLightbox(i));
        row.appendChild(b); cards.push(b);
      });
      flow.appendChild(row);
      const n = notes[ri];
      if (n && ri < rows.length - 1) {
        const note = document.createElement('div');
        note.className = 'm-note reveal';
        note.innerHTML = '<p></p><span></span>';
        $('p', note).textContent = `“${n.q}”`; $('span', note).textContent = n.s;
        flow.appendChild(note);
      }
    });
    lazyClips(cards, 0.6);
  }

  /* The someday list */
  function initSomeday() {
    const btns = $$('#somedayList button'), msg = $('#somedayMsg');
    if (!btns.length) return;
    const base = msg.textContent;
    btns.forEach((b) => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      vibrate(on ? 12 : 6);
      const n = btns.filter((x) => x.getAttribute('aria-pressed') === 'true').length;
      msg.classList.toggle('done', n === btns.length);
      if (n === btns.length) {
        msg.textContent = "Then it's a plan. Someday, hopefully. ♡";
        const r = msg.getBoundingClientRect();
        burst(70, 0.5, clamp((r.top + r.height / 2) / window.innerHeight, 0.1, 0.9), true);
        vibrate([20, 50, 30]);
      } else msg.textContent = n ? `${n} of ${btns.length} saved for someday ♡` : base;
    }));
  }

  /* Hero arch clip */
  function initHeroClip() {
    const v = $('#heroClip');
    v.muted = true;
    const favs = CONFIG.clips.filter((c) => /star_tingwithlov|letterstodani|fallingslowli/.test(c));
    v.src = clipSrc((favs.length ? favs : CONFIG.clips)[(Math.random() * (favs.length || CONFIG.clips.length)) | 0]);
    v.addEventListener('loadeddata', () => { v.classList.add('ready'); const p = v.play(); if (p && p.catch) p.catch(() => {}); }, { once: true });
    v.load();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { if (en.isIntersecting) { const p = v.play(); p && p.catch && p.catch(() => {}); } else v.pause(); }).observe(v);
    }
  }

  /* Postcards */
  function initPostcards() {
    $$('.postcard').forEach((pc) => pc.addEventListener('click', () => {
      const f = pc.classList.toggle('flipped');
      pc.setAttribute('aria-pressed', String(f));
      vibrate(8);
    }));
  }

  /* =========================================================
     MEMORY REEL + LIGHTBOX
     ========================================================= */
  const reelOrder = shuffle(CONFIG.clips);
  function initReel() {
    const reel = $('#reel');
    const frag = document.createDocumentFragment();
    reelOrder.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'clip';
      b.setAttribute('aria-label', `Watch clip ${i + 1}`);
      b.innerHTML = `<video muted playsinline loop preload="none"></video><span class="clip-no">Nº ${pad(i + 1)}</span><span class="clip-play" aria-hidden="true"><svg><use href="#i-play"/></svg></span>`;
      const v = $('video', b); v.muted = true; v.dataset.src = clipSrc(f);
      b.addEventListener('click', () => openLightbox(i));
      frag.appendChild(b);
    });
    reel.appendChild(frag);
    $('#reelCount').textContent = `${reelOrder.length} little films · swipe to wander →`;

    // Lazy load near the viewport; autoplay muted only while mostly visible.
    lazyClips($$('.clip', reel), 0.7);

    const by = () => Math.round(reel.clientWidth * 0.8);
    $('#reelPrev').addEventListener('click', () => reel.scrollBy({ left: -by(), behavior: 'smooth' }));
    $('#reelNext').addEventListener('click', () => reel.scrollBy({ left: by(), behavior: 'smooth' }));
  }

  const lb = $('#lightbox'), lbVideo = $('#lbVideo');
  let lbIndex = 0, lbSound = false, lbLastFocus = null;
  function openLightbox(i) {
    lbLastFocus = document.activeElement;
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    showLb(i);
    setTimeout(() => $('#lbClose').focus({ preventScroll: true }), 60);
  }
  function showLb(i) {
    lbIndex = (i + reelOrder.length) % reelOrder.length;
    lbVideo.muted = !lbSound;
    lbVideo.src = clipSrc(reelOrder[lbIndex]);
    const p = lbVideo.play(); if (p && p.catch) p.catch(() => {});
    $('#lbCount').textContent = `${pad(lbIndex + 1)} / ${pad(reelOrder.length)}`;
  }
  function closeLightbox() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    lbVideo.pause(); lbVideo.removeAttribute('src'); lbVideo.load();
    if (lbSound) Music.duck(false);
    lbLastFocus && lbLastFocus.focus && lbLastFocus.focus({ preventScroll: true });
  }
  function setLbSound(on) {
    lbSound = on;
    lbVideo.muted = !on;
    $('#lbSound').setAttribute('aria-pressed', String(on));
    $('#lbSoundIcon').setAttribute('href', on ? '#i-sound' : '#i-mute');
    $('#lbSound span').textContent = on ? 'Sound on' : 'Sound off';
    Music.duck(on); // softly lower the soundtrack while a clip speaks
  }
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => showLb(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => showLb(lbIndex + 1));
  $('#lbSound').addEventListener('click', () => setLbSound(!lbSound));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    else if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
  });
  // swipe
  let tx = 0, ty = 0;
  lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showLb(lbIndex + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeLightbox();
  }, { passive: true });

  /* =========================================================
     LETTER
     ========================================================= */
  function initLetter() {
    const env = $('#envelope'), paper = $('#letterPaper');
    $$('p, h3', paper).forEach((el, i) => el.style.setProperty('--i', i));
    env.addEventListener('click', () => {
      if (env.classList.contains('open')) { paper.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' }); return; }
      env.classList.add('open');
      env.setAttribute('aria-expanded', 'true');
      vibrate([15, 40, 25]);
      const r = env.getBoundingClientRect();
      burst(40, (r.left + r.width / 2) / window.innerWidth, (r.top + r.height * 0.6) / window.innerHeight, true);
      setTimeout(() => {
        paper.classList.add('shown'); paper.setAttribute('aria-hidden', 'false');
        setTimeout(() => paper.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start', inline: 'nearest' }), 250);
      }, 1100);
    });
  }

  /* =========================================================
     CAKE
     ========================================================= */
  let litCount = 0;
  function initCake() {
    const host = $('#candles');
    for (let i = 0; i < CONFIG.candles; i++) {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'candle';
      const n = CONFIG.candles - 1 || 1;
      c.style.setProperty('--h', Math.round(14 * Math.sin(Math.PI * i / n) + (i % 2 ? 0 : 7)) + 'px');
      c.setAttribute('aria-label', `Blow out candle ${i + 1}`);
      c.innerHTML = '<span class="flame"></span><span class="smoke"></span><span class="candle-stick"></span>';
      c.addEventListener('click', () => blow(c));
      host.appendChild(c);
    }
    litCount = CONFIG.candles;
    $('#blowAll').addEventListener('click', () => {
      if (!litCount) return relight();
      $$('.candle:not(.out)').forEach((c, i) => setTimeout(() => blow(c), i * 70));
    });
    $('#micBlow').addEventListener('click', micBlow);
  }
  function blow(c) {
    if (c.classList.contains('out')) return;
    c.classList.add('out'); vibrate(10);
    litCount--;
    const msg = $('#cakeMsg');
    if (litCount > 0) msg.textContent = litCount === 1 ? 'One more… make it count.' : `${litCount} candles left. Keep wishing…`;
    else wishDone();
  }
  function wishDone() {
    const msg = $('#cakeMsg');
    msg.textContent = 'Nineteen candles, one wish. It’s on its way, Trinity ♡';
    msg.classList.add('done');
    $('#blowAll').innerHTML = 'Light them again <svg><use href="#i-spark"/></svg>';
    stopMic();
    vibrate([30, 50, 30, 50, 60]);
    burst(160, 0.5, 0.55);
    setTimeout(() => burst(90, 0.2, 0.4), 350);
    setTimeout(() => burst(90, 0.8, 0.4), 600);
  }
  function relight() {
    $$('.candle').forEach((c) => c.classList.remove('out'));
    litCount = CONFIG.candles;
    const msg = $('#cakeMsg'); msg.classList.remove('done'); msg.textContent = 'Close your eyes. Think of something wonderful.';
    $('#blowAll').innerHTML = 'Blow them all out <svg><use href="#i-spark"/></svg>';
  }
  let micStream = null, micRaf = 0;
  async function micBlow() {
    const btn = $('#micBlow');
    if (micStream) { stopMic(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { $('#cakeMsg').textContent = 'No mic here, just tap the candles ♡'; return; }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } });
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      const src = ctx.createMediaStreamSource(micStream);
      const an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an);
      const data = new Uint8Array(an.frequencyBinCount);
      btn.classList.add('listening'); btn.lastChild.textContent = ' Blow now…';
      micStream._ctx = ctx;
      let streak = 0;
      const loop = () => {
        an.getByteFrequencyData(data);
        let low = 0; for (let i = 1; i < 24; i++) low += data[i];
        low /= 23;
        if (low > 150) { streak++; if (streak % 4 === 0) { $$('.candle:not(.out)').slice(0, 2).forEach(blow); } } else streak = 0;
        if (micStream) micRaf = requestAnimationFrame(loop);
      };
      loop();
    } catch (_) {
      $('#cakeMsg').textContent = 'No worries, just tap the candles ♡';
      micStream = null;
    }
  }
  function stopMic() {
    cancelAnimationFrame(micRaf);
    if (micStream) { micStream.getTracks().forEach((t) => t.stop()); try { micStream._ctx.close(); } catch (_) {} }
    micStream = null;
    const btn = $('#micBlow'); btn.classList.remove('listening'); btn.lastChild.textContent = ' Use my mic';
  }

  /* =========================================================
     CONFETTI (tiny canvas engine)
     ========================================================= */
  const cv = $('#confetti'), cx = cv.getContext('2d');
  let parts = [], confRaf = 0, dpr = 1;
  function sizeCanvas() { dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
  sizeCanvas(); window.addEventListener('resize', sizeCanvas, { passive: true });
  function burst(n, x = 0.5, y = 0.5, hearts = false) {
    if (reduceMotion) return;
    const bloom = body.classList.contains('bloom');
    const cols = bloom ? ['#F4A9C2', '#E3CCFF', '#F1C27D', '#C9A7FF', '#FFFFFF', '#EFA0C0', '#F3DAA8'] : ['#F3B562', '#B892FF', '#E69D45', '#FFE3B8', '#7E57C2'];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 9;
      parts.push({
        x: x * innerWidth, y: y * innerHeight, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 6,
        r: 4 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .3,
        c: cols[(Math.random() * cols.length) | 0], life: 0, max: 90 + Math.random() * 60,
        shape: hearts && Math.random() < .6 ? 2 : (Math.random() < .5 ? 0 : 1)
      });
    }
    if (!confRaf) confRaf = requestAnimationFrame(drawConfetti);
  }
  function heart(r) {
    cx.beginPath(); cx.moveTo(0, r * .35);
    cx.bezierCurveTo(-r * 1.2, -r * .5, -r * .5, -r * 1.3, 0, -r * .45);
    cx.bezierCurveTo(r * .5, -r * 1.3, r * 1.2, -r * .5, 0, r * .35); cx.fill();
  }
  function drawConfetti() {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life < p.max);
    for (const p of parts) {
      p.life++; p.vx *= .985; p.vy = p.vy * .985 + .22; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      cx.save(); cx.globalAlpha = 1 - p.life / p.max; cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c;
      if (p.shape === 0) cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      else if (p.shape === 1) { cx.beginPath(); cx.arc(0, 0, p.r / 2.4, 0, Math.PI * 2); cx.fill(); }
      else heart(p.r);
      cx.restore();
    }
    if (parts.length) confRaf = requestAnimationFrame(drawConfetti);
    else { confRaf = 0; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  /* Pause background media when the tab hides (battery), music keeps going */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) $$('.clip video, .m-card video, #heroClip').forEach((v) => v.pause());
  });
})();
