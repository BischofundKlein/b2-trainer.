/* "Lernen & Üben": a second view for every Teil 2 topic. Shared by index.html and handy.html.
   LEARN.render(container, topic, api)
   api = { say(key, text, voice, onWord, onEnd), stop(), wrap(text, ctxIndex) -> html, hl: "class used while speaking", en: bool } */
(function(){
"use strict";
const CSS = `
.ln{--ln-a:#8b2e2e;--ln-g:#e0a26b;--ln-ok:#2f6b4f}
.ln-tabs{display:flex;gap:8px;margin:0 0 16px}
.ln-tabs button{flex:1;border:1px solid #e6ddd0;background:#fff;border-radius:14px;padding:10px 8px;font-weight:700;font-size:15px;cursor:pointer}
.ln-tabs button.on{background:#8b2e2e;color:#fff;border-color:#8b2e2e}
.ln-intro{background:#211c17;color:#efe6d8;border-radius:18px;padding:16px 18px;margin-bottom:14px}
.ln-intro b{color:#f3c99d}
.ln-steps{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.ln-steps a{background:#3a2f27;color:#efe6d8;border-radius:999px;padding:5px 11px;font-size:13px;text-decoration:none;font-weight:600}
.ln-card{background:#fffdf9;border:1px solid #e6ddd0;border-radius:18px;padding:16px 18px;margin-bottom:14px;scroll-margin-top:80px}
.ln-h{display:flex;align-items:center;gap:10px;margin-bottom:4px;flex-wrap:wrap}
.ln-h h3{font-family:Fraunces,serif;font-size:20px;margin:0;flex:1;min-width:180px}
.ln-h small{display:block;font-family:Inter,sans-serif;font-weight:400;font-size:13px;color:#6f665b}
.ln-b{border:1px solid #e6ddd0;background:#fff;border-radius:999px;padding:7px 13px;font-weight:600;font-size:14px;cursor:pointer;white-space:nowrap}
.ln-b.p{background:#8b2e2e;color:#fff;border-color:#8b2e2e}
.ln-b.on{background:#211c17;color:#fff;border-color:#211c17}
.ln-say{border:0;background:#f3e3df;color:#8b2e2e;width:32px;height:32px;border-radius:50%;cursor:pointer;flex:none;font-size:13px}
.ln-en{color:#6f665b;font-style:italic;font-size:14px;margin-top:2px}
.ln-motto{font-family:Fraunces,serif;font-size:22px;line-height:1.35;color:#8b2e2e;display:flex;gap:10px;align-items:flex-start}
.ln-f{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px dashed #e6ddd0}
.ln-f:first-of-type{border-top:0}
.ln-fi{width:50px;flex:none;text-align:center;font-size:28px;line-height:1}
.ln-fi small{display:block;font-size:10.5px;font-weight:700;color:#6f665b;text-transform:uppercase;letter-spacing:.04em;margin-top:3px}
.ln-kw{font-weight:700;font-size:18px;color:#211c17;background:#fff1d6;display:inline-block;border-radius:8px;padding:1px 8px;margin-bottom:3px}
.ln-fs{font-size:16.5px;line-height:1.55}
.ln.keys .ln-fs,.ln.keys .ln-f .ln-en{display:none}
.ln-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.ln-flip{perspective:900px;height:150px;cursor:pointer}
.ln-flip>div{position:relative;width:100%;height:100%;transition:transform .45s;transform-style:preserve-3d}
.ln-flip.open>div{transform:rotateY(180deg)}
.ln-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;border:1px solid #e6ddd0}
.ln-front{background:#fff;text-align:center;font-weight:700;font-size:18px}
.ln-front small{font-weight:400;font-size:12px;color:#6f665b;margin-top:6px}
.ln-back{background:#211c17;color:#efe6d8;transform:rotateY(180deg);font-size:14px}
.ln-back b{color:#f3c99d;font-size:16px;display:block;margin-bottom:4px}
.ln-known{outline:3px solid #2f6b4f}
.ln-gap{display:inline-block;min-width:90px;border-bottom:2px solid #8b2e2e;text-align:center;color:#8b2e2e;font-weight:700}
.ln-gap.ok{color:#2f6b4f;border-color:#2f6b4f}
.ln-q{padding:10px 0;border-top:1px dashed #e6ddd0;font-size:16.5px}
.ln-q:first-of-type{border-top:0}
.ln-opts{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.ln-opts button{border:1px solid #e6ddd0;background:#fff;border-radius:999px;padding:6px 12px;font-size:14.5px;cursor:pointer}
.ln-opts button.bad{background:#f8d7d3;border-color:#d9a19a;animation:ln-shake .3s}
.ln-opts button.good{background:#e1efe7;border-color:#2f6b4f;color:#2f6b4f;font-weight:700}
@keyframes ln-shake{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.ln-score{font-weight:700;color:#2f6b4f}
.ln-built{min-height:54px;border:2px dashed #e0a26b;border-radius:14px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;background:#fffaf0}
.ln-chips{display:flex;flex-wrap:wrap;gap:6px}
.ln-chip{border:1px solid #cbbca8;background:#fff;border-radius:10px;padding:6px 10px;font-size:15.5px;cursor:pointer}
.ln-built .ln-chip{background:#211c17;color:#fff;border-color:#211c17}
.ln-res{font-weight:700;margin-top:6px;min-height:22px}
.ln-qa{border-top:1px dashed #e6ddd0;padding:12px 0}
.ln-qa:first-of-type{border-top:0}
.ln-qq{display:flex;gap:10px;align-items:flex-start;font-weight:600;font-size:16.5px}
.ln-qq .who{background:#211c17;color:#fff;border-radius:999px;font-size:11px;padding:3px 8px;flex:none;margin-top:3px}
.ln-ans{display:none;margin-top:8px;background:#e1efe7;border-radius:12px;padding:10px 12px}
.ln-ans.show{display:block}
.ln-timer{font-weight:700;font-variant-numeric:tabular-nums;color:#8b2e2e;margin-left:6px}
.ln-big{font-size:56px;font-weight:800;text-align:center;color:#8b2e2e;font-variant-numeric:tabular-nums;line-height:1.1}
.ln-cues{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}
.ln-cues span{background:#fff1d6;border-radius:999px;padding:6px 12px;font-weight:700}
.ln-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px}
.ln-note{font-size:13px;color:#6f665b;margin-top:8px;text-align:center}
`;
const FINGERS = [["👍","Daumen","Worum geht es?"],["☝️","Zeigefinger","Meine Meinung"],["✌️","Mittelfinger","Ein Vorteil"],["💍","Ringfinger","Ein Nachteil"],["🤙","Kleiner Finger","Lösung"]];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let style = false, timer = null, rec = null;
window.LEARN_EN = [];

function render(root, t, api){
  if (!style) { const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); style = true; }
  clearInterval(timer);
  const L = t.learn, id = t.id;
  window.LEARN_EN = [];
  const ctx = en => (window.LEARN_EN.push(en), window.LEARN_EN.length - 1);
  const W = (de, en) => api.wrap(de, ctx(en));
  const enLine = en => api.en ? `<div class="ln-en">${esc(en)}</div>` : "";
  const sayBtn = (key, voice) => `<button class="ln-say" data-k="${key}" data-v="${voice||'seraphina'}" aria-label="Vorlesen">▶</button>`;
  let h = `<div class="ln" id="lnRoot">
  <div class="ln-intro">🧠 <b>So lernt man ein Thema in 6 Schritten:</b> Merksatz → 5 Finger → Wörter → Lücken füllen → Sätze bauen → frei sprechen.<br>Die <b>5-Finger-Methode</b> ist in jedem Thema gleich: Daumen = Thema, Zeigefinger = Meinung, Mittelfinger = Vorteil, Ringfinger = Nachteil, kleiner Finger = Lösung. In der Prüfung zählt sie einfach ihre Finger ab.
  <div class="ln-steps"><a href="#ln1">1 Merksatz</a><a href="#ln2">2 Finger</a><a href="#ln3">3 Wörter</a><a href="#ln4">4 Lücken</a><a href="#ln5">5 Sätze bauen</a><a href="#ln6">6 Prüfer</a><a href="#ln7">7 Eine Minute</a></div></div>`;
  // 1 motto
  h += `<div class="ln-card" id="ln1"><div class="ln-h"><h3>1 · Merksatz<small>One sentence that holds the whole topic – say it 3 times</small></h3></div>
    <div class="ln-motto">${sayBtn(id+"/L_m")}<div>${W(L.motto[0], L.motto[1])}${enLine(L.motto[1])}</div></div></div>`;
  // 2 fingers
  h += `<div class="ln-card" id="ln2"><div class="ln-h"><h3>2 · Die 5-Finger-Methode<small>Five fingers = five things to say. First read, then hide the sentences and talk from the keywords.</small></h3>
    <button class="ln-b" data-act="keys">🙈 Nur Stichwörter</button><button class="ln-b p" data-act="fingers">▶ Alle anhören</button></div>`;
  L.fingers.forEach(([kw, de, en], i) => {
    h += `<div class="ln-f" id="lnf${i}"><div class="ln-fi">${FINGERS[i][0]}<small>${FINGERS[i][1]}</small></div><div style="flex:1"><div class="ln-kw">${esc(kw)}</div>
      <div class="ln-fs" data-sp>${W(de, en)}</div>${enLine(en)}</div>${sayBtn(id+"/L_f"+i)}</div>`;
  });
  h += `</div>`;
  // 3 words
  h += `<div class="ln-card" id="ln3"><div class="ln-h"><h3>3 · Wortschatz-Karten<small>Tap a card to turn it. Tap ✓ on the back when you know it.</small></h3><button class="ln-b" data-act="mixw">🔀 Mischen</button></div><div class="ln-grid" id="lnGrid">`;
  const known = store(id);
  L.words.forEach((w, i) => {
    h += `<div class="ln-flip ${known[i]?'ln-known':''}" data-flip="${i}"><div>
      <div class="ln-face ln-front">${esc(w.w)}<small>tippen zum Umdrehen</small></div>
      <div class="ln-face ln-back"><b>${esc(w.en)}</b><span data-sp>${esc(w.ex)}</span><span style="display:flex;gap:6px;margin-top:8px">${sayBtn(id+"/L_v"+i)}${sayBtn(id+"/L_w"+i)}<button class="ln-b" data-know="${i}" style="padding:4px 10px">✓</button></span></div></div></div>`;
  });
  h += `</div></div>`;
  // 4 gaps
  const choices = shuffle(L.words.map(w => w.blank));
  h += `<div class="ln-card" id="ln4"><div class="ln-h"><h3>4 · Lückentext<small>Which word fits? <span class="ln-score" id="lnScore">0 / ${L.words.length}</span></small></h3><button class="ln-b" data-act="regap">↻ Neu</button></div>`;
  shuffle(L.words.map((w, i) => [w, i])).forEach(([w, i]) => {
    const [a, b] = [w.ex.slice(0, w.ex.indexOf(w.blank)), w.ex.slice(w.ex.indexOf(w.blank) + w.blank.length)];
    h += `<div class="ln-q" data-gap="${i}">${esc(a)}<span class="ln-gap">?</span>${esc(b)}${enLine(w.exen)}<div class="ln-opts">${choices.map(c => `<button data-gopt="${esc(c)}">${esc(c)}</button>`).join("")}</div></div>`;
  });
  h += `</div>`;
  // 5 build
  h += `<div class="ln-card" id="ln5"><div class="ln-h"><h3>5 · Sätze bauen<small>Tap the words in the right order</small></h3><button class="ln-b" data-act="nextb">Nächster Satz ⏭</button></div><div id="lnBuild"></div></div>`;
  // 6 examiner
  h += `<div class="ln-card" id="ln6"><div class="ln-h"><h3>6 · Der Prüfer fragt<small>Listen, answer out loud (30 s), then compare with the model answer</small></h3></div>`;
  L.qa.forEach(([q, qen, a, aen], i) => {
    h += `<div class="ln-qa"><div class="ln-qq"><span class="who">Prüfer</span><div style="flex:1">${W(q, qen)}${enLine(qen)}</div>${sayBtn(id+"/L_q"+i, "florian")}</div>
      <div class="ln-row" style="justify-content:flex-start"><button class="ln-b p" data-ans="${i}">🎤 Ich antworte <span class="ln-timer" id="lnT${i}"></span></button><button class="ln-b" data-show="${i}">Musterantwort</button></div>
      <div class="ln-ans" id="lnA${i}"><div style="display:flex;gap:10px;align-items:flex-start"><div style="flex:1" data-sp>${W(a, aen)}${enLine(aen)}</div>${sayBtn(id+"/L_a"+i)}</div></div></div>`;
  });
  h += `</div>`;
  // 7 one minute
  h += `<div class="ln-card" id="ln7"><div class="ln-h"><h3>7 · Eine Minute frei sprechen<small>Only the keywords – count your five fingers and talk for 60 seconds</small></h3></div>
    <div class="ln-cues">${L.fingers.map(([kw], i) => `<span>${FINGERS[i][0]} ${esc(kw)}</span>`).join("")}</div>
    <div class="ln-big" id="lnBig">1:00</div>
    <div class="ln-row"><button class="ln-b p" data-act="minute">▶ Start</button><button class="ln-b" data-act="record">🎙 Mit Aufnahme</button></div>
    <div id="lnRec"></div><div class="ln-note">Tipp: Nimm dich auf und hör dir danach zu. Hast du alle 5 Finger benutzt?</div></div>`;
  root.innerHTML = h + `</div>`;

  /* ---------- behaviour ---------- */
  const R = root.querySelector("#lnRoot");
  const playEl = (btn, next) => {
    const key = btn.dataset.k, text = textOf(t, key), holder = btn.closest(".ln-f,.ln-motto,.ln-qq,.ln-ans,.ln-back");
    const spans = holder ? [...holder.querySelectorAll(".w")] : [];
    api.say(key, text, btn.dataset.v, i => spans.forEach(s => s.classList.toggle(api.hl, +s.dataset.s <= i && i < +s.dataset.e)),
      () => { spans.forEach(s => s.classList.remove(api.hl)); next && next(); });
  };
  let built = [], bi = 0, score = 0, gapsLeft = new Set(L.words.map((_, i) => i));
  const renderBuild = () => {
    const [kw, de] = L.fingers[bi % 5];
    const words = de.split(" "); built = [];
    const pool = shuffle(words.map((w, i) => [w, i]));
    R.querySelector("#lnBuild").innerHTML = `<div style="font-size:14px;color:#6f665b">${FINGERS[bi % 5][0]} ${FINGERS[bi % 5][1]} · <b>${esc(kw)}</b></div>
      <div class="ln-built" id="lnBuilt"></div><div class="ln-chips" id="lnPool">${pool.map(([w, i]) => `<button class="ln-chip" data-w="${i}">${esc(w)}</button>`).join("")}</div>
      <div class="ln-res" id="lnRes"></div>`;
    R.querySelector("#lnBuild").dataset.target = de;
  };
  renderBuild();
  R.addEventListener("click", e => {
    const b = e.target.closest("button, .ln-flip");
    if (!b) return;
    if (b.classList.contains("ln-say")) { e.stopPropagation(); playEl(b); return; }
    const act = b.dataset.act;
    if (act === "keys") { R.classList.toggle("keys"); b.classList.toggle("on"); return; }
    if (act === "fingers") {
      const btns = [...R.querySelectorAll("#ln2 .ln-say")];
      const step = i => { if (i < btns.length) { btns[i].closest(".ln-f").scrollIntoView({behavior:"smooth", block:"center"}); playEl(btns[i], () => setTimeout(() => step(i + 1), 600)); } };
      step(0); return;
    }
    if (act === "mixw") { const g = R.querySelector("#lnGrid"); shuffle([...g.children]).forEach(c => g.appendChild(c)); return; }
    if (act === "regap") { render(root, t, api); root.querySelector("#ln4").scrollIntoView(); return; }
    if (act === "nextb") { bi++; renderBuild(); return; }
    if (act === "minute" || act === "record") { minute(R, act === "record"); return; }
    if (b.dataset.know != null) { e.stopPropagation(); const k = store(id); k[b.dataset.know] = !k[b.dataset.know]; save(id, k); b.closest(".ln-flip").classList.toggle("ln-known", !!k[b.dataset.know]); return; }
    if (b.dataset.flip != null) { b.classList.toggle("open"); return; }
    if (b.dataset.gopt != null) {
      const q = b.closest(".ln-q"), w = L.words[+q.dataset.gap];
      if (q.dataset.done) return;
      if (b.dataset.gopt === w.blank) {
        b.classList.add("good"); q.dataset.done = 1; const g = q.querySelector(".ln-gap"); g.textContent = w.blank; g.classList.add("ok");
        score++; R.querySelector("#lnScore").textContent = `${score} / ${L.words.length}`;
        api.say(id + "/L_w" + q.dataset.gap, w.ex, "seraphina", null, () => {});
      } else { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); }
      return;
    }
    if (b.dataset.w != null) {
      const pool = R.querySelector("#lnPool"), area = R.querySelector("#lnBuilt");
      (b.parentElement === pool ? area : pool).appendChild(b);
      const target = R.querySelector("#lnBuild").dataset.target, now = [...area.children].map(c => c.textContent).join(" ");
      const res = R.querySelector("#lnRes");
      if (!pool.children.length) {
        if (now === target) { res.innerHTML = `<span style="color:#2f6b4f">✓ Super! Richtig.</span>`; api.say(id + "/L_f" + (bi % 5), target, "seraphina", null, () => {}); }
        else res.innerHTML = `<span style="color:#8b2e2e">Fast! Tippe Wörter an, um sie zurückzulegen.</span>`;
      } else res.textContent = "";
      return;
    }
    if (b.dataset.show != null) { R.querySelector("#lnA" + b.dataset.show).classList.add("show"); const sb = R.querySelector(`#lnA${b.dataset.show} .ln-say`); playEl(sb); return; }
    if (b.dataset.ans != null) {
      const i = b.dataset.ans, qb = b.closest(".ln-qa").querySelector(".ln-say");
      playEl(qb, () => {
        let n = 30; const el = R.querySelector("#lnT" + i); clearInterval(timer);
        el.textContent = n + " s";
        timer = setInterval(() => { n--; el.textContent = n > 0 ? n + " s" : ""; if (n <= 0) { clearInterval(timer); R.querySelector("#lnA" + i).classList.add("show"); playEl(R.querySelector(`#lnA${i} .ln-say`)); } }, 1000);
      });
      return;
    }
  });
}
function minute(R, withRec){
  clearInterval(timer);
  const big = R.querySelector("#lnBig"), out = R.querySelector("#lnRec");
  let n = 60;
  const fmt = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  const go = () => {
    big.textContent = fmt(n);
    timer = setInterval(() => { n--; big.textContent = fmt(Math.max(0, n)); if (n <= 0) { clearInterval(timer); big.textContent = "Fertig! 🎉"; if (rec && rec.state === "recording") rec.stop(); } }, 1000);
  };
  if (!withRec) { go(); return; }
  if (!navigator.mediaDevices || !window.MediaRecorder) { out.innerHTML = `<div class="ln-note">Aufnahme wird hier nicht unterstützt – der Timer läuft trotzdem.</div>`; go(); return; }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    const chunks = []; rec = new MediaRecorder(stream);
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => { stream.getTracks().forEach(tr => tr.stop()); const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); out.innerHTML = `<div class="ln-note">Deine Aufnahme:</div><audio controls src="${url}" style="width:100%;margin-top:6px"></audio>`; };
    rec.start(); out.innerHTML = `<div class="ln-note">🔴 Aufnahme läuft …</div>`; go();
  }).catch(() => { out.innerHTML = `<div class="ln-note">Kein Mikrofon-Zugriff – der Timer läuft trotzdem.</div>`; go(); });
}
function textOf(t, key){
  const L = t.learn, m = key.split("/L_")[1], i = +m.slice(1);
  if (m === "m") return L.motto[0];
  return { f: () => L.fingers[i][1], v: () => L.words[i].say, w: () => L.words[i].ex, q: () => L.qa[i][0], a: () => L.qa[i][2] }[m[0]]();
}
function store(id){ try { return JSON.parse(localStorage.getItem("b2known_" + id) || "{}"); } catch(e){ return {}; } }
function save(id, v){ try { localStorage.setItem("b2known_" + id, JSON.stringify(v)); } catch(e){} }
window.LEARN = { render, stop: () => { clearInterval(timer); if (rec && rec.state === "recording") rec.stop(); } };
})();
