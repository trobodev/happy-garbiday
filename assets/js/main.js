const CONFIG = {
  name: "Garbi",
  age: 29,
  wallpaper: "assets/img/wallpaper.png",
  wallpaperMobile: "assets/img/wallpaper-1080x1920.png",
  music: "assets/audio/music.mp3",
  sections: { intro: [0, 33], quiz: [33, null], final: [64, null] },
  questions: [
    { text: "¿Cuál fue el primer coche de Brandon Harrison?", answer: "Buffalo", wrong: ["Savanna", "Euros"] },
    { text: "¿Qué número es la skin de Brandon Harrison?", answer: "22", wrong: ["28", "25"] },
    { text: "Brandon Harrison fue miembro de varias familias, pero nunca perteneció a…", answer: "Los Santos Vagos", wrong: ["Grove Street Families", "Ballas"] },
    { text: "¿Qué S.O. vio nacer a Brandon Harrison?", answer: "Windows XP", wrong: ["Windows Vista", "Windows 7"] },
    { text: "La única forma de acabar con Brandon Harrison era…", answer: "Llamando a su casa", wrong: ["Llamando a la policía", "Llamando al ejército"] }
  ]
};

const $ = id => document.getElementById(id);

(function buildBg(){
  const st = $("stars");
  for (let i = 0; i < 80; i++){
    const s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.opacity = .25 + Math.random() * .75;
    s.style.animationDelay = -Math.random() * 3.5 + "s";
    s.style.animationDuration = 2.5 + Math.random() * 3 + "s";
    st.appendChild(s);
  }

  [["city-far", 14, 30, 55, 1.6, 2.6], ["city-near", 16, 25, 45, 1.4, 2.4]].forEach(([id, n, base, peak, fmin, fspan]) => {
    const city = $(id), mid = (n - 1) / 2;
    for (let i = 0; i < n; i++){
      const b = document.createElement("b");
      const center = 1 - Math.abs(i - mid) / mid;
      b.style.height = (base + Math.random() * 25 + center * peak) + "%";
      b.style.flex = (fmin + Math.random() * fspan) + "";
      b.style.zIndex = Math.round(100 - Math.abs(i - mid) * 3 + Math.random() * 4);
      const cls = [];
      if (Math.random() < .2){ cls.push("ant"); b.appendChild(document.createElement("i")); }
      if (Math.random() < .25) cls.push("dark");
      b.className = cls.join(" ");
      city.appendChild(b);
    }
  });
  $("lead-sub").textContent = `${CONFIG.questions.length} preguntas. 0 fallos.`;

  const TRUNK = '<path class="trunk" d="M98 320 C92 240 88 170 102 100 L110 100 C98 170 104 240 112 320Z"/>';
  const CROWN = '<g class="crown"><path d="M106 100 C70 62 28 64 0 94 C34 74 70 80 106 104Z"/><path d="M106 100 C80 42 40 22 8 32 C48 38 82 62 104 106Z"/><path d="M106 100 C120 42 160 22 196 36 C156 40 124 66 108 106Z"/><path d="M106 100 C150 68 186 76 200 106 C170 86 140 86 108 106Z"/><path d="M106 100 C100 52 112 16 140 0 C120 32 114 64 110 104Z"/><path d="M106 100 C66 92 40 112 28 140 C52 116 78 108 106 106Z"/><path d="M106 100 C146 96 170 118 180 146 C158 120 134 110 108 106Z"/></g>';
  function palm(parent, left, width, flip, dur){
    const wrap = document.createElement("div");
    wrap.className = "palm";
    wrap.style.left = left; wrap.style.width = width;
    wrap.style.setProperty("--d", dur + "s");
    if (flip) wrap.style.transform = "scaleX(-1)";
    wrap.innerHTML = `<svg viewBox="0 0 200 320" style="width:100%;display:block;overflow:visible">${TRUNK}${CROWN}</svg>`;
    wrap.querySelectorAll(".crown,.trunk").forEach(e => e.style.animationDelay = -Math.random() * dur + "s");
    parent.appendChild(wrap);
  }
  palm($("palms-back"), "6vw",  "min(13vw,140px)", false, 7);
  palm($("palms-back"), "16vw", "min(10vw,110px)", true,  8.5);
  palm($("palms-back"), "78vw", "min(12vw,130px)", true,  7.5);
  palm($("palms-back"), "88vw", "min(9vw,100px)",  false, 9);
  palm($("palms-front"), "-5vw", "min(28vw,300px)", false, 6);
  palm($("palms-front"), "79vw", "min(26vw,290px)", true,  6.8);

  function bird(){
    const n = 2 + Math.floor(Math.random() * 3), top = 10 + Math.random() * 30, dur = 18 + Math.random() * 10;
    for (let i = 0; i < n; i++){
      const b = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      b.setAttribute("viewBox", "0 0 26 12");
      b.innerHTML = '<path d="M1 2 Q7 10 13 6 Q19 10 25 2"/>';
      b.style.top = (top + i * 1.6 + Math.random()) + "vh";
      b.style.animationDuration = dur + "s";
      b.style.animationDelay = i * .5 + "s";
      b.querySelector("path").style.animationDelay = Math.random() * .5 + "s";
      $("birds").appendChild(b);
      setTimeout(() => b.remove(), (dur + 3) * 1000);
    }
  }
  setTimeout(bird, 1500); setInterval(bird, 14000);

  const layers = [...document.querySelectorAll(".bg > [data-depth]")];
  addEventListener("mousemove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    layers.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate(${-x * d}px, ${-y * d * .5}px)`; });
  });
})();

const Sound = (() => {
  let ctx, master, music, songBus, comp, delay, fb, timer, step = 0, nextT = 0, on = true, songBuf = null, songState = "loading", cur = null, wanted = null, synthOn = false, el = null, elRange = null, elVol = 0, elDuck = 1, elTarget = 0, elFadeT = null, elLooping = false;
  const BPM = 96, S16 = 60 / BPM / 4;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const PROG = [ {r:57, q:[0,3,7]}, {r:53, q:[0,4,7]}, {r:60, q:[0,4,7]}, {r:55, q:[0,4,7]} ];
  let noiseBuf;

  function init(){
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
    master = ctx.createGain(); master.gain.value = .9; master.connect(comp);
    music = ctx.createGain(); music.gain.value = .5; music.connect(master);
    songBus = ctx.createGain(); songBus.gain.value = .85; songBus.connect(master);
    delay = ctx.createDelay(); delay.delayTime.value = S16 * 3;
    fb = ctx.createGain(); fb.gain.value = .32;
    delay.connect(fb); fb.connect(delay); delay.connect(music);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1;
  }

  function tone(type, freq, t, dur, vol, cutoff = 4000, dest = music, toDelay = false){
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = freq;
    f.type = "lowpass"; f.frequency.value = cutoff;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(dest); if (toDelay) g.connect(delay);
    o.start(t); o.stop(t + dur + .05);
  }
  function noise(t, dur, vol, type, freq, dest = music){
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t); s.stop(t + dur + .05);
  }
  function kick(t){
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .12);
    g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.0001, t + .32);
    o.connect(g); g.connect(music); o.start(t); o.stop(t + .35);
  }
  function pad(chord, t, dur){
    chord.q.forEach(iv => [-6, 6].forEach(det => {
      const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      o.type = "sawtooth"; o.frequency.value = mtof(chord.r + iv); o.detune.value = det;
      f.type = "lowpass"; f.frequency.value = 1100;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(.028, t + .4);
      g.gain.linearRampToValueAtTime(.022, t + dur - .2);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(f); f.connect(g); g.connect(music); o.start(t); o.stop(t + dur + .05);
    }));
  }

  function schedule(){
    while (nextT < ctx.currentTime + 0.12){
      const bar = Math.floor(step / 16) % 4, s = step % 16, ch = PROG[bar];
      if (s === 0) pad(ch, nextT, S16 * 16);
      if (s % 4 === 0) kick(nextT);
      if (s === 4 || s === 12) noise(nextT, .18, .45, "bandpass", 1800);
      if (s % 2 === 1) noise(nextT, .045, .12, "highpass", 7000);
      if (s % 2 === 0) tone("sawtooth", mtof(ch.r - 24), nextT, S16 * 1.8, .22, 520);
      const arp = [0,1,2,1, 2,0,1,2][s % 8];
      if (step >= 32) tone("square", mtof(ch.r + 12 + ch.q[arp]), nextT, S16 * .9, .045, 2600, music, true);
      nextT += S16; step++;
    }
  }

  function startSynth(){
    if (synthOn) return;
    synthOn = true;
    nextT = ctx.currentTime + .05;
    clearInterval(timer); timer = setInterval(schedule, 25);
  }

  function load(){
    init();
    fetch(CONFIG.music)
      .then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then(b => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)))
      .then(buf => { songBuf = buf; songState = "ready"; if (wanted) play(wanted.name, wanted.fade); })
      .catch(loadElement);
  }

  function loadElement(){
    el = new Audio();
    el.preload = "auto";
    el.addEventListener("loadedmetadata", () => { songState = "element"; if (wanted) play(wanted.name, wanted.fade); }, { once: true });
    el.addEventListener("error", () => { el = null; songState = "none"; if (wanted && ctx.state === "running") startSynth(); }, { once: true });
    el.src = CONFIG.music;
    setInterval(() => {
      if (!el || !elRange || el.paused) return;
      if (!elLooping && (el.currentTime >= elRange[1] - 1.2 || el.ended)){
        elLooping = true;
        elFade(0, 1, () => { el.currentTime = elRange[0]; el.play().catch(() => {}); elFade(1, 1, () => { elLooping = false; }); });
      }
    }, 40);
  }

  function elApply(){ if (el) el.volume = Math.max(0, Math.min(1, elVol * elDuck * .85)); }

  function elFade(to, secs, done){
    clearInterval(elFadeT);
    const from = elVol, t0 = performance.now(), ms = Math.max(50, secs * 1000);
    elFadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      elVol = from + (to - from) * k; elApply();
      if (k >= 1){ clearInterval(elFadeT); if (done) done(); }
    }, 30);
  }

  function rangeOf(name, dur){
    const [a, bRaw] = CONFIG.sections[name];
    return [a, Math.min(bRaw == null ? dur : bRaw, dur)];
  }

  function play(name, fade = 2.5){
    wanted = { name, fade };
    if (!ctx || ctx.state !== "running") return;
    if (songState === "loading") return;
    if (songState === "none"){ startSynth(); return; }
    if (cur && cur.name === name) return;
    if (cur && cur.timer) clearTimeout(cur.timer);
    if (songState === "element"){
      const r = rangeOf(name, el.duration || 1e9);
      const go = () => {
        elRange = r; el.currentTime = r[0];
        el.play().catch(() => {});
        elFade(1, fade);
      };
      if (cur && !el.paused) elFade(0, Math.min(.8, fade / 2), go); else { elVol = 0; elApply(); go(); }
      elLooping = false;
      cur = { name };
      return;
    }
    const [a, b] = rangeOf(name, songBuf.duration);
    const token = {};
    if (cur && cur.src) fadeOut(cur, fade);
    cur = { name, token };
    startPiece(a, b, fade, token);
  }

  const XF = 2;

  function fadeOut(piece, secs){
    const t = ctx.currentTime;
    piece.g.gain.cancelScheduledValues(t);
    piece.g.gain.setValueAtTime(piece.g.gain.value, t);
    piece.g.gain.linearRampToValueAtTime(0.0001, t + Math.max(.05, secs));
    piece.src.stop(t + Math.max(.05, secs) + .1);
  }

  function startPiece(a, b, fade, token){
    if (!cur || cur.token !== token) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = songBuf;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(1, t + Math.max(.05, fade));
    src.connect(g); g.connect(songBus);
    src.start(t, a, b - a + .2);
    const prev = cur.src ? { src: cur.src, g: cur.g } : null;
    cur.src = src; cur.g = g;
    if (prev) fadeOut(prev, fade);
    const len = Math.max(1, b - a - XF);
    cur.timer = setTimeout(() => startPiece(a, b, XF, token), len * 1000);
  }

  function unlock(){
    init();
    if (ctx.state !== "running") ctx.resume().then(() => { if (wanted) play(wanted.name, wanted.fade); });
  }

  function duck(level, time = .4){
    if (el){
      const from = elDuck, t0 = performance.now();
      const iv = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / (time * 1000)); elDuck = from + (level - from) * k; elApply(); if (k >= 1) clearInterval(iv); }, 30);
    }
    if (!ctx) return;
    const t = ctx.currentTime;
    [[music, .5], [songBus, .85]].forEach(([n, base]) => {
      n.gain.cancelScheduledValues(t);
      n.gain.setValueAtTime(n.gain.value, t);
      n.gain.linearRampToValueAtTime(base * level, t + time);
    });
  }

  function toggle(){
    on = !on;
    if (ctx) master.gain.value = on ? .9 : 0;
    if (el) el.muted = !on;
    return on;
  }

  const sfx = {
    blip(){ if (!ctx) return; tone("square", 880, ctx.currentTime, .07, .08, 5000, master); },
    ok(){ if (!ctx) return; const t = ctx.currentTime;
      [72, 76, 79, 84].forEach((n, i) => tone("square", mtof(n), t + i * .07, .18, .1, 6000, master)); },
    wasted(){ if (!ctx) return; const t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(30, t + 1.2);
      g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 1.7);
      noise(t, .9, .6, "lowpass", 260, master);
      noise(t + .55, .5, .25, "bandpass", 900, master);
      [196, 233.1, 293.7].forEach(f => tone("triangle", f, t + 1.0, 2.2, .12, 2400, master));
      tone("sine", 98, t + 1.0, 2.4, .35, 800, master); },
    passed(){ if (!ctx) return; const t = ctx.currentTime;
      [[60,64,67],[62,65,69],[64,67,71],[65,69,72,77]].forEach((c, i) =>
        c.forEach(n => tone("sawtooth", mtof(n), t + i * .22, i === 3 ? 1.6 : .25, .06, 3500, master)));
      kick(t); kick(t + .66); }
  };

  return { load, play, unlock, toggle, duck, sfx };
})();

function show(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("on"));
  $(id).classList.add("on");
  window.scrollTo(0, 0);
}

(function build3D(){
  const DEPTH = 20;
  document.querySelectorAll(".line-3d").forEach(line => {
    const txt = line.dataset.text;
    for (let i = DEPTH; i >= 1; i--){
      const s = document.createElement("span");
      s.className = "layer"; s.textContent = txt;
      const k = i / DEPTH;
      s.style.color = `rgb(${Math.round(190 - 150 * k)},${Math.round(40 - 20 * k)},${Math.round(120 - 60 * k)})`;
      s.style.transform = `translateZ(${-i * 2.4}px)`;
      if (i === DEPTH) s.style.textShadow = "0 0 60px rgba(255,95,162,.55)";
      line.appendChild(s);
    }
    const f = document.createElement("span"); f.className = "front"; f.textContent = txt; line.appendChild(f);
    const sh = document.createElement("span"); sh.className = "shine"; sh.textContent = txt; line.appendChild(sh);
  });
  let mx = 0, my = 0, cx = 0, cy = 0;
  const onMove = (x, y) => { mx = (x / innerWidth - .5) * 2; my = (y / innerHeight - .5) * 2; };
  addEventListener("mousemove", e => onMove(e.clientX, e.clientY));
  addEventListener("touchmove", e => onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  const el = $("title-3d");
  (function loop(t){
    cx += (mx - cx) * .06; cy += (my - cy) * .06;
    el.style.transform = `rotateX(${-cy * 12 + Math.cos(t / 1700) * 4 + 6}deg) rotateY(${cx * 20 + Math.sin(t / 1400) * 9}deg)`;
    requestAnimationFrame(loop);
  })(0);
})();

const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let lastSig = null;
try { lastSig = localStorage.getItem("quiz-order"); } catch(e){}

function newRound(){
  let round, sig, tries = 0;
  do {
    round = shuffle(CONFIG.questions).map(q => ({ text: q.text, answer: q.answer, options: shuffle([q.answer, ...q.wrong]) }));
    sig = round.map(q => q.text + "=" + q.options.join("|")).join("#");
  } while (sig === lastSig && ++tries < 30);
  lastSig = sig;
  try { localStorage.setItem("quiz-order", sig); } catch(e){}
  return round;
}

let round = [], qi = 0, locked = false;

function startQuiz(){
  round = newRound(); qi = 0;
  show("screen-quiz"); renderQ();
}

function renderQ(){
  const q = round[qi];
  locked = false;
  $("steps").innerHTML = round.map((_, k) => `<span class="${k < qi ? "done" : k === qi ? "cur" : ""}"></span>`).join("");
  $("qnum").textContent = `Pregunta ${qi + 1} de ${round.length}`;
  $("question").textContent = q.text;
  const box = $("options"); box.innerHTML = "";
  q.options.forEach(op => {
    const b = document.createElement("button");
    b.className = "opt"; b.textContent = op;
    b.onclick = () => answer(op, b);
    box.appendChild(b);
  });
  const s = $("screen-quiz"); s.classList.remove("on"); void s.offsetWidth; s.classList.add("on");
}

function answer(op, btn){
  if (locked) return;
  locked = true;
  if (op === round[qi].answer){
    btn.classList.add("ok");
    Sound.sfx.ok();
    $("flash").classList.remove("go"); void $("flash").offsetWidth; $("flash").classList.add("go");
    setTimeout(() => { qi++; qi < round.length ? renderQ() : win(); }, 650);
  } else {
    btn.classList.add("bad");
    wasted();
  }
}

function wasted(){
  Sound.duck(.08, .3); Sound.sfx.wasted();
  document.body.classList.add("dying");
  $("wasted").classList.add("on");
  setTimeout(() => {
    $("wasted").classList.remove("on");
    document.body.classList.remove("dying");
    Sound.duck(1, 1.2);
    startQuiz();
  }, 4200);
}

$("start-btn").onclick = () => {
  Sound.unlock();
  Sound.play("quiz", 2.5);
  Sound.sfx.blip();
  startQuiz();
};

function win(){
  const img = $("wallpaper-img");
  img.classList.remove("missing");
  img.onerror = () => img.classList.add("missing");
  img.src = CONFIG.wallpaper;
  $("wallpaper-mobile-img").src = CONFIG.wallpaperMobile;
  buildDownloads();
  show("screen-trend");
}

$("trend-btn").onclick = () => { Sound.sfx.blip(); show("screen-quote"); };

let returnTimer = null;
$("quote-btn").onclick = () => {
  Sound.sfx.blip();
  $("return-screen").classList.add("on");
  returnTimer = setTimeout(reveal, 6800);
};
$("return-screen").onclick = () => { if ($("return-screen").classList.contains("on")) reveal(); };

function reveal(){
  clearTimeout(returnTimer);
  if (!$("return-screen").classList.contains("on")) return;
  $("return-screen").classList.remove("on");
  document.body.classList.add("final");
  show("screen-final");
  Sound.duck(.35); Sound.sfx.passed();
  Sound.play("final", 2.5);
  setTimeout(() => Sound.duck(1, 2), 2200);
  confetti(); setTimeout(confetti, 1200);
}

const SIZES = [[1920, 1080, "Full HD"], [1600, 900, "HD+"], [1366, 768, "Portátil"], [1080, 1920, "Móvil"]];

function buildDownloads(){
  const box = $("download-list"); box.innerHTML = "";
  SIZES.forEach(([w, h, name]) => {
    const a = document.createElement("a");
    a.className = "pill big";
    a.href = `assets/img/wallpaper-${w}x${h}.png`;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = `${w}×${h}<small>${name}</small>`;
    box.appendChild(a);
  });
}

function confetti(){
  const col = ["#f7a8cf", "#ff5fa2", "#ff9a5a", "#c76bff", "#ffd27a", "#ffffff"];
  for (let n = 0; n < 140; n++){
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = col[n % col.length];
    c.style.animationDuration = 2.6 + Math.random() * 2.6 + "s";
    c.style.animationDelay = Math.random() * .8 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6500);
  }
}

$("music-btn").onclick = () => {
  const on = Sound.toggle();
  Sound.unlock();
  $("music-btn").classList.toggle("off", !on);
};

Sound.load();
Sound.play("intro", .3);
Sound.unlock();
["pointerdown", "keydown", "touchend"].forEach(ev => addEventListener(ev, () => Sound.unlock(), { once: true, capture: true }));

const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 820);
if (isMobile) $("mobile-screen").classList.add("on");
$("mobile-continue").onclick = () => $("mobile-screen").classList.remove("on");

const wallpaperRow = document.querySelector(".wallpaper-row");
const focusMobile = on => wallpaperRow.classList.toggle("focus-mobile", on);
document.querySelector(".wallpaper-mobile").addEventListener("mouseenter", () => focusMobile(true));
document.querySelector(".wallpaper-mobile").addEventListener("click", () => focusMobile(true));
document.querySelector(".wallpaper-frame").addEventListener("mouseenter", () => focusMobile(false));
document.querySelector(".wallpaper-frame").addEventListener("click", () => focusMobile(false));
