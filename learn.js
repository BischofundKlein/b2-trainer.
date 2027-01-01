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

/* ---------- "Auf den Punkt": 4 short paragraphs, same frames in every topic ---------- */
const PCSS = `
.pt-head{background:#fffdf9;border:2px solid #e0a26b;border-radius:18px;padding:14px 18px;margin-bottom:14px}
.pt-head b{color:#8b2e2e}
.pt-frames{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:14.5px;margin-top:8px}
.pt-frames span:nth-child(odd){font-weight:700;color:#6f665b}
.pt-p{background:#fffdf9;border:1px solid #e6ddd0;border-radius:18px;padding:14px 18px;margin-bottom:12px}
.pt-ph{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.pt-n{width:34px;height:34px;border-radius:50%;background:#8b2e2e;color:#fff;display:grid;place-items:center;font-weight:800;flex:none}
.pt-t{flex:1;font-family:Fraunces,serif;font-weight:600;font-size:18px;line-height:1.2}
.pt-t small{display:block;font-family:Inter,sans-serif;font-weight:400;font-size:12.5px;color:#6f665b}
.pt-s{display:flex;gap:8px;align-items:flex-start;padding:5px 0;font-size:17.5px;line-height:1.6}
.pt-s .tx{flex:1}
.pt-s.cur{background:#fff4d1;border-radius:10px}
.ln-fr{color:#8b2e2e;font-weight:700}
.pt.starts .pt-s:not(.open) .w:not(.ln-fr){filter:blur(5px)}
.pt.starts .pt-s{cursor:pointer}
.pt-bar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
`;
const FRAMES = [/^Der Text handelt (von|davon|vom)/,/^Dabei (geht es( vor allem)? um|wohnen|erzählt der Autor)/,/^Erstens steht im Text, dass/,/^Meiner Meinung nach/,/^Zweitens erwähnt der Autor,?( dass)?/,/^Ich bin der Ansicht, dass/,/^Drittens wird im Text gesagt, dass/,/^Ich persönlich finde( es)?/,/^Alles in allem/,/, weil /,/, denn /];
const PTITLE = [["Worum geht es?","What is the text about?"],["Erster Punkt + meine Meinung","First point + my opinion (weil)"],["Zweiter Punkt + meine Meinung","Second point + my opinion (denn)"],["Dritter Punkt + Meinung + Fazit","Third point + opinion + conclusion"]];
let pstyle = false;
function renderPoint(root, t, api){
  if (!style) { const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); style = true; }
  if (!pstyle) { const st = document.createElement("style"); st.textContent = PCSS; document.head.appendChild(st); pstyle = true; }
  clearInterval(timer);
  window.LEARN_EN = [];
  const ctx = en => (window.LEARN_EN.push(en), window.LEARN_EN.length - 1);
  const id = t.id, P = t.point;
  let h = `<div class="pt" id="ptRoot">
  <div class="pt-head">🎯 <b>Diskussion auf den Punkt:</b> 4 kurze Absätze – in allen 32 Themen mit denselben Satzanfängen. Lerne die Satzanfänge einmal, dann musst du nur noch den Inhalt einsetzen.
   <div class="pt-frames"><span>1</span><span>Der Text handelt von … · Dabei geht es um …</span><span>2</span><span>Erstens steht im Text, dass … · Meiner Meinung nach …, weil …</span><span>3</span><span>Zweitens erwähnt der Autor, dass … · Ich bin der Ansicht, dass …, denn …</span><span>4</span><span>Drittens wird im Text gesagt, dass … · Ich persönlich finde … · Alles in allem …</span></div></div>
  <div class="pt-bar"><button class="ln-b p" data-pt="all">▶ Alles anhören</button><button class="ln-b" data-pt="shadow">🗣️ Nachsprechen</button><button class="ln-b" data-pt="starts">🙈 Nur Satzanfänge</button></div>`;
  P.forEach((para, pi) => {
    h += `<div class="pt-p"><div class="pt-ph"><div class="pt-n">${pi+1}</div><div class="pt-t">${PTITLE[pi][0]}<small>${PTITLE[pi][1]}</small></div><button class="ln-say" data-pp="${pi}" aria-label="Absatz anhören">▶</button></div>`;
    para.forEach(([de, en], k) => {
      h += `<div class="pt-s" id="pt-${pi}-${k}" data-k="${id}/P_${pi}_${k}"><div class="tx">${api.wrap(de, ctx(en))}${api.en ? `<div class="ln-en">${esc(en)}</div>` : ""}</div><button class="ln-say" data-ps="${pi}|${k}" aria-label="Vorlesen">▶</button></div>`;
    });
    h += `</div>`;
  });
  root.innerHTML = h + `</div>`;
  const R = root.querySelector("#ptRoot");
  // mark the fixed sentence frames
  R.querySelectorAll(".pt-s").forEach(el => {
    const [pi, k] = el.id.slice(3).split("-").map(Number), de = P[pi][k][0], rng = [];
    FRAMES.forEach(re => { for (const m of de.matchAll(new RegExp(re.source, "g"))) rng.push([m.index, m.index + m[0].length]); });
    el.querySelectorAll(".w").forEach(w => { if (rng.some(([a, b]) => +w.dataset.s >= a && +w.dataset.s < b)) w.classList.add("ln-fr"); });
  });
  const items = []; P.forEach((para, pi) => para.forEach((_, k) => items.push([pi, k])));
  let tok = 0;
  const playOne = (pi, k, next) => {
    const el = R.querySelector(`#pt-${pi}-${k}`), spans = [...el.querySelectorAll(".w")];
    R.querySelectorAll(".pt-s.cur").forEach(x => x.classList.remove("cur")); el.classList.add("cur", "open");
    api.say(el.dataset.k, P[pi][k][0], "seraphina", i => spans.forEach(s => s.classList.toggle(api.hl, +s.dataset.s <= i && i < +s.dataset.e)),
      () => { spans.forEach(s => s.classList.remove(api.hl)); next && next(); });
  };
  const run = (list, shadow) => {
    const my = ++tok; clearInterval(timer);
    const step = n => {
      if (my !== tok || n >= list.length) { R.querySelectorAll(".pt-s.cur").forEach(x => x.classList.remove("cur")); return; }
      const [pi, k] = list[n]; R.querySelector(`#pt-${pi}-${k}`).scrollIntoView({ behavior: "smooth", block: "center" });
      playOne(pi, k, () => { if (my !== tok) return;
        const wait = shadow ? (P[pi][k][0].split(" ").length * 550 + 1500) : 500;
        setTimeout(() => step(n + 1), wait); });
    };
    step(0);
  };
  R.addEventListener("click", e => {
    const b = e.target.closest("button, .pt-s");
    if (!b) return;
    if (b.dataset.ps) { tok++; const [pi, k] = b.dataset.ps.split("|").map(Number); playOne(pi, k); return; }
    if (b.dataset.pp != null) { run(items.filter(([pi]) => pi === +b.dataset.pp)); return; }
    if (b.dataset.pt === "all") { run(items); return; }
    if (b.dataset.pt === "shadow") { run(items, true); return; }
    if (b.dataset.pt === "starts") { R.classList.toggle("starts"); b.classList.toggle("on"); R.querySelectorAll(".pt-s.open").forEach(x => x.classList.remove("open")); return; }
    if (b.classList.contains("pt-s") && R.classList.contains("starts")) { b.classList.toggle("open"); }
  });
  LEARN._stopPoint = () => { tok++; };
}


/* ---------- Teil 2: ⚡ Einfach – 4 short points, each with a filler phrase ---------- */
const ECSS = `
.ez-head{background:#f1f7f2;border:2px solid #2f6b4f;border-radius:18px;padding:14px 18px;margin-bottom:14px;font-size:15.5px;line-height:1.55}
.ez-head b{color:#2f6b4f}
.ez-p{background:#fffdf9;border:1px solid #e6ddd0;border-radius:18px;padding:12px 16px;margin-bottom:10px}
.ez-ph{display:flex;align-items:center;gap:10px;margin-bottom:4px}
.ez-n{width:34px;height:34px;border-radius:50%;background:#2f6b4f;color:#fff;display:grid;place-items:center;font-size:17px;flex:none}
.ez-t{flex:1;font-weight:700;font-size:15px;color:#2f6b4f}
.ez-t small{font-weight:400;color:#6f665b;margin-left:6px}
.ez-s{font-size:21px;line-height:1.55;padding:4px 6px;border-radius:10px}
.ez-s.cur{background:#fff4d1}
.ez-s .ez-f{color:#8a8176;font-style:italic}
.ez-s .ez-c{font-weight:700;color:#1f1a16}
.ez-alt{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;font-size:13px;color:#6f665b;align-items:center}
.ez-alt i{font-style:normal;background:#eef2ee;border-radius:999px;padding:3px 10px;color:#2f6b4f}
.ez.hide .ez-c{background:#e6ddd0;color:transparent;border-radius:4px}
.ez.hide .ez-s.open .ez-c{background:none;color:#1f1a16}
.ez.hide .ez-s{cursor:pointer}
`;
const EZ = [
 ["🟢","Thema","topic",["Es geht hier um","Im Grunde geht es um"]],
 ["💬","Meinung","opinion",["Also ich denke,","Ich glaube,"]],
 ["💡","Grund","reason",["Ganz einfach:","Das Wichtigste ist:"]],
 ["👀","Beispiel","example",["Ein Beispiel:","Bei uns ist es so:"]],
 ["⚖️","Andere Seite","the other side",["Das Problem ist aber:","Trotzdem muss man sagen:"]],
 ["🙋","Meine Erfahrung","my experience",["Aus meiner Erfahrung:","In meinem Heimatland ist es so:"]],
 ["✅","Vorschlag","suggestion",["Kurz gesagt:","Am Ende heißt das:"]],
 ["🏁","Fazit","conclusion",["Zum Schluss:","Mein Fazit:"]],
];
let estyle = false;
function renderEasy(root, t, api){
  if (!style) { const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); style = true; }
  if (!estyle) { const st = document.createElement("style"); st.textContent = ECSS; document.head.appendChild(st); estyle = true; }
  clearInterval(timer);
  window.LEARN_EN = [];
  const ctx = en => (window.LEARN_EN.push(en), window.LEARN_EN.length - 1);
  const id = t.id, E = t.easy, full = p => p[0] + " " + p[1];
  let h = `<div class="ez" id="ezRoot">
  <div class="ez-head">⚡ <b>Einfach sagen:</b> nur 8 kurze Punkte – Thema, Meinung, Grund, Beispiel, andere Seite, meine Erfahrung, Vorschlag, Fazit. Der <i style="color:#8a8176">graue Anfang</i> ist in allen 32 Themen gleich, nur der <b style="color:#1f1a16">fette Teil</b> ändert sich. Das reicht, um sicher anzufangen – danach redest du einfach mit deinen Füllwörtern weiter.</div>
  <div class="pt-bar"><button class="ln-b p" data-ez="all">▶ Alles anhören</button><button class="ln-b" data-ez="shadow">🗣️ Nachsprechen</button><button class="ln-b" data-ez="hide">🙈 Fetten Teil verstecken</button></div>`;
  E.forEach((p, k) => {
    const [ic, ti, tiEn, alts] = EZ[k];
    h += `<div class="ez-p"><div class="ez-ph"><div class="ez-n">${ic}</div><div class="ez-t">${k+1}. ${ti}<small>${tiEn}</small></div><button class="ln-say" data-es="${k}" aria-label="Vorlesen">▶</button></div>
      <div class="ez-s" id="ez-${k}" data-k="${id}/E_${k}">${api.wrap(full(p), ctx(p[2]))}</div>
      ${api.en ? `<div class="ln-en">${esc(p[2])}</div>` : ""}
      <div class="ez-alt">oder: ${alts.map(a => `<i>${esc(a)} …</i>`).join("")}</div></div>`;
  });
  root.innerHTML = h + `</div>`;
  const R = root.querySelector("#ezRoot");
  E.forEach((p, k) => R.querySelectorAll(`#ez-${k} .w`).forEach(w => w.classList.add(+w.dataset.s < p[0].length ? "ez-f" : "ez-c")));
  let tok = 0;
  const playOne = (k, next) => {
    const el = R.querySelector(`#ez-${k}`), spans = [...el.querySelectorAll(".w")];
    R.querySelectorAll(".ez-s.cur").forEach(x => x.classList.remove("cur")); el.classList.add("cur", "open");
    api.say(el.dataset.k, full(E[k]), "seraphina", i => spans.forEach(s => s.classList.toggle(api.hl, +s.dataset.s <= i && i < +s.dataset.e)),
      () => { spans.forEach(s => s.classList.remove(api.hl)); next && next(); });
  };
  const run = shadow => {
    const my = ++tok;
    const step = k => {
      if (my !== tok || k >= E.length) { R.querySelectorAll(".ez-s.cur").forEach(x => x.classList.remove("cur")); return; }
      R.querySelector(`#ez-${k}`).scrollIntoView({ behavior: "smooth", block: "center" });
      playOne(k, () => { if (my !== tok) return; setTimeout(() => step(k + 1), shadow ? full(E[k]).split(" ").length * 600 + 1500 : 500); });
    };
    step(0);
  };
  R.addEventListener("click", e => {
    const b = e.target.closest("button, .ez-s");
    if (!b) return;
    if (b.dataset.es != null) { tok++; playOne(+b.dataset.es); return; }
    if (b.dataset.ez === "all") { run(false); return; }
    if (b.dataset.ez === "shadow") { run(true); return; }
    if (b.dataset.ez === "hide") { R.classList.toggle("hide"); b.classList.toggle("on"); R.querySelectorAll(".ez-s.open").forEach(x => x.classList.remove("open")); return; }
    if (b.classList.contains("ez-s") && R.classList.contains("hide")) b.classList.toggle("open");
  });
  LEARN._stopPoint = () => { tok++; };
}

/* ---------- Teil 3: paragraphs that repeat across the tasks ---------- */
const COMMON = [
 ["Anfang", "▶", "Einstieg", "Opening", /^(Was hältst du davon, wenn wir das zusammen planen\?)$/],
 ["Anfang", "🤝", "Zusagen", "Agreeing to help", /^(Gute Idee, ich bin dabei!)$/],
 ["Anfang", "📋", "Vorgehen", "How we'll go about it", /^(Lass uns Punkt für Punkt vorgehen|Am besten besprechen wir alles der Reihe nach|Lass uns die wichtigsten Punkte nacheinander besprechen)/],
 ["Planung", "📍", "Ort", "Place", /^(Was den Ort angeht, würde ich )(.+)( vorschlagen, weil dort genug Platz für alle ist.*)$/, "[Ort]"],
 ["Planung", "📅", "Termin", "Date", /^(Was den Termin betrifft, finde ich )(.+)( am besten, denn dann haben die meisten Leute Zeit.*)$/, "[Termin]"],
 ["Planung", "🎉", "Programm", "Programme", /^(Bezüglich des Programms schlage ich vor, )(.+)(, damit es für alle interessant und abwechslungsreich wird\.)$/, "[was wir machen]"],
 ["Planung", "💻", "Technik", "Technology", /^(Bezüglich der Technik schlage ich vor, einen Laptop.*)$/],
 ["Planung", "📢", "Werbung", "Advertising", /^(Was die Werbung angeht, würde ich vorschlagen, dass wir Plakate in der Stadt.*)$/],
 ["Planung", "💶", "Finanzierung", "Financing", /^(Was die Finanzierung betrifft, finde ich es wichtig.*)$/],
 ["Planung", "🍽️", "Essen", "Food", /^(Bezüglich des Essens schlage ich vor, ein kleines Buffet.*)$/],
 ["Planung", "🥤", "Getränke", "Drinks", /^(Was die Getränke angeht, wäre es sinnvoll.*)$/],
 ["Planung", "🙋", "Helfer", "Helpers", /^(Was die Helfer betrifft, finde ich es wichtig.*)$/],
 ["Planung", "✉️", "Einladung", "Invitation", /^(Was die Einladung angeht, würde ich vorschlagen, eine Chatgruppe.*)$/],
 ["Planung", "🪙", "Kosten", "Costs", /^(Was die Kosten betrifft, finde ich es fair.*)$/],
 ["Ende", "⚠️", "Einwand: Erlaubnis", "Objection: permission", /^(Allerdings müssen wir noch klären, ob wir dafür eine Erlaubnis brauchen\..*)$/],
 ["Ende", "✅", "Antwort auf den Einwand", "Answering the objection", /^(Gute Idee, ich frage gleich morgen nach.*)$/],
 ["Ende", "🗂️", "Aufgaben verteilen", "Dividing up the tasks", /^(Lass uns jetzt die Aufgaben verteilen\.)$/],
 ["Ende", "🏁", "Abschluss", "Wrapping up", /^(Dann haben wir alles besprochen\.)$/],
 ["Ende", "⏰", "Treffen vereinbaren", "Arranging to meet", /^(Perfekt! Wann treffen wir uns, um alles noch einmal zu besprechen\?)$/],
 ["Ende", "👋", "Zusagen & Tschüss", "Confirming & goodbye", /^(Ja, das passt mir gut\.)$/],
];
// returns [{grp, icon, title, en, tpl, ex:[de,en], uses:[[ti,si,k]], key, voice}]
function common(TOPICS){
  const plans = TOPICS.map((t, i) => [t, i]).filter(([t]) => t.type === "plan");
  return COMMON.map(([grp, icon, title, en, re, slot]) => {
    const uses = []; let ex = null, key = null, voice = null;
    plans.forEach(([t, ti]) => {
      let hit = null;
      t.sections.forEach(([who, _w, ss], si) => ss.forEach(([de, den], k) => { if (!hit && re.test(de)) hit = [si, k, de, den, who]; }));
      if (hit) { uses.push([ti, hit[0], hit[1]]); if (!ex) { ex = [hit[2], hit[3]]; key = t.id + "/" + hit[0] + "_" + hit[1]; voice = hit[4] === "Person A" ? "florian" : "seraphina"; } }
    });
    let tpl = ex ? ex[0] : "";
    if (ex && slot) { const m = ex[0].match(re); tpl = m[1] + slot + m[3]; }
    return { grp, icon, title, en, tpl, ex, uses, key, voice, slot: !!slot, re };
  }).filter(c => c.uses.length >= 2);
}
// short labels of the planning points one task contains
function pointsOf(TOPICS, t){
  return COMMON.filter(c => c[0] === "Planung" && t.sections.some(([, , ss]) => ss.some(([de]) => c[4].test(de)))).map(c => c[1] + " " + c[2]);
}
let cstyle = false;
const CCSS = `
.cm-intro{background:#211c17;color:#efe6d8;border-radius:18px;padding:16px 18px;margin-bottom:14px}
.cm-intro b{color:#f3c99d}
.cm-grp{font-family:Fraunces,serif;font-size:21px;margin:20px 0 10px}
.cm-c{background:#fffdf9;border:1px solid #e6ddd0;border-radius:16px;padding:12px 16px;margin-bottom:10px}
.cm-h{display:flex;align-items:center;gap:10px}
.cm-i{font-size:22px;width:30px;text-align:center;flex:none}
.cm-t{flex:1;font-weight:700;font-size:17px}
.cm-t small{font-weight:400;color:#6f665b;font-size:13px;margin-left:6px}
.cm-n{background:#e1efe7;color:#2f6b4f;border-radius:999px;padding:3px 10px;font-size:13px;font-weight:700;white-space:nowrap}
.cm-s{font-size:16.5px;line-height:1.6;margin:8px 0 2px}
.cm-slot{background:#fff1d6;color:#8b2e2e;font-weight:700;border-radius:6px;padding:0 4px}
.cm-uses summary{cursor:pointer;color:#8b2e2e;font-weight:600;font-size:14px;margin-top:6px}
.cm-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.cm-chips button{border:1px solid #e6ddd0;background:#fff;border-radius:999px;padding:4px 10px;font-size:13px;cursor:pointer}
`;
function renderCommon(root, TOPICS, api){
  if (!cstyle) { const st = document.createElement("style"); st.textContent = CSS + CCSS; document.head.appendChild(st); cstyle = true; }
  const list = common(TOPICS), plans = TOPICS.filter(t => t.type === "plan").length;
  window.LEARN_EN = [];
  const ctx = en => (window.LEARN_EN.push(en), window.LEARN_EN.length - 1);
  const GR = { Anfang: ["1 · Am Anfang", "Opening"], Planung: ["2 · Die Planungspunkte", "The planning points – the same sentence in every task, only the part in [brackets] changes"], Ende: ["3 · Am Ende", "Closing"] };
  let h = `<div class="cm-intro">♻ <b>Gemeinsame Absätze in Teil 3.</b> Diese Sätze kommen in vielen Aufgaben <b>wortgleich</b> vor. Wer sie auswendig kann, hat den größten Teil jeder Aufgabe schon gelernt. Die Zahl zeigt, in wie vielen der ${plans} Aufgaben der Satz vorkommt.</div>`;
  let g = "";
  list.forEach((c, n) => {
    if (c.grp !== g) { g = c.grp; h += `<h2 class="cm-grp">${GR[g][0]}<small style="display:block;font-family:Inter,sans-serif;font-size:13px;font-weight:400;color:#6f665b">${GR[g][1]}</small></h2>`; }
    let sent;
    if (c.slot) { const [a, b] = c.tpl.split(/\[[^\]]+\]/); const sl = c.tpl.match(/\[[^\]]+\]/)[0]; sent = esc(a) + `<span class="cm-slot">${esc(sl)}</span>` + esc(b); }
    else sent = api.wrap(c.ex[0], ctx(c.ex[1]));
    h += `<div class="cm-c" id="cm-${n}"><div class="cm-h"><div class="cm-i">${c.icon}</div><div class="cm-t">${esc(c.title)}<small>${esc(c.en)}</small></div><span class="cm-n">${c.uses.length} / ${plans}</span><button class="ln-say" data-cm="${n}" aria-label="Vorlesen">▶</button></div>
      <div class="cm-s">${sent}</div>${api.en ? `<div class="ln-en">${esc(c.ex[1])}</div>` : ""}
      <details class="cm-uses"><summary>In diesen Aufgaben anzeigen</summary><div class="cm-chips">${c.uses.map(([ti, si, k]) => `<button data-open="${ti}|${si}|${k}">${esc(TOPICS[ti].title)}</button>`).join("")}</div></details></div>`;
  });
  root.innerHTML = h;
  root.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cm != null) { const c = list[+b.dataset.cm], el = root.querySelector("#cm-" + b.dataset.cm), spans = [...el.querySelectorAll(".w")];
      api.say(c.key, c.ex[0], c.voice, i => spans.forEach(s => s.classList.toggle(api.hl, +s.dataset.s <= i && i < +s.dataset.e)), () => spans.forEach(s => s.classList.remove(api.hl))); return; }
    if (b.dataset.open) { const [ti, si, k] = b.dataset.open.split("|").map(Number); api.open(ti, si, k); }
  };
}

/* ---------- warm-up paragraphs, identical in every topic of a part ---------- */
const FCSS = `
.fl{border:2px solid #2f6b4f;background:#f4faf6;border-radius:18px;padding:12px 16px;margin-bottom:16px}
.fl>summary{cursor:pointer;font-weight:700;font-size:16px;color:#2f6b4f;list-style:none;display:flex;align-items:center;gap:8px}
.fl>summary::-webkit-details-marker{display:none}
.fl>summary small{font-weight:400;color:#6f665b;font-size:13px}
.fl>summary .tg{margin-left:auto;font-size:13px;color:#2f6b4f}
.fl-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-top:10px}
.fl-p{background:#fff;border:1px solid #cfe3d6;border-radius:14px;padding:12px 14px}
.fl-h{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.fl-h b{flex:1;font-size:15.5px}
.fl-h b small{display:block;font-weight:400;font-size:12.5px;color:#6f665b}
.fl-t{font-size:16.5px;line-height:1.65}
.fl-s{border-radius:6px}
.fl-s.cur{background:#fff4d1}
`;
let fstyle = false, ftok = 0;
function renderFill(root, kind, paras, api){
  if (!style) { const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st); style = true; }
  if (!fstyle) { const st = document.createElement("style"); st.textContent = FCSS; document.head.appendChild(st); fstyle = true; }
  window.FILL_EN = [];
  const ctx = en => (window.FILL_EN.push(en), window.FILL_EN.length - 1);
  let open = true; try { open = localStorage.getItem("fill_closed_" + kind) !== "1"; } catch(e){}
  let h = `<details class="fl" ${open ? "open" : ""}><summary>💬 Startsätze <small>– in ${kind === "disc" ? "allen 32 Themen" : "allen 47 Aufgaben"} gleich · helfen beim Anfangen und Zeit gewinnen</small><span class="tg">${open ? "▲" : "▼"}</span></summary><div class="fl-g">`;
  paras.forEach((p, pi) => {
    h += `<div class="fl-p"><div class="fl-h"><b>${pi === 0 ? "1️⃣" : "2️⃣"} ${esc(p.title)}${p.odd ? " ✨" : ""}<small>${esc(p.en)}</small></b><button class="ln-say" data-fp="${pi}" aria-label="Anhören">▶</button></div><div class="fl-t">` +
      p.s.map(([de, en], k) => `<span class="fl-s" id="fl-${kind}-${pi}-${k}">${api.wrap(de, ctx(en))}</span>`).join(" ") +
      (api.en ? `<div class="ln-en">${esc(p.s.map(x => x[1]).join(" "))}</div>` : "") + `</div></div>`;
  });
  root.innerHTML = h + `</div></details>`;
  const D = root.querySelector("details");
  D.addEventListener("toggle", () => { try { localStorage.setItem("fill_closed_" + kind, D.open ? "0" : "1"); } catch(e){} D.querySelector(".tg").textContent = D.open ? "▲" : "▼"; });
  D.addEventListener("click", e => {
    const b = e.target.closest("[data-fp]"); if (!b) return;
    e.preventDefault(); const pi = +b.dataset.fp, my = ++ftok, S = paras[pi].s;
    const step = k => {
      if (my !== ftok || k >= S.length) { D.querySelectorAll(".fl-s.cur").forEach(x => x.classList.remove("cur")); return; }
      const el = D.querySelector(`#fl-${kind}-${pi}-${k}`), spans = [...el.querySelectorAll(".w")];
      D.querySelectorAll(".fl-s.cur").forEach(x => x.classList.remove("cur")); el.classList.add("cur");
      api.say(`fill/${paras[pi].key ? paras[pi].key : kind + "_" + pi}_${k}`, S[k][0], "seraphina", i => spans.forEach(s => s.classList.toggle(api.hl, +s.dataset.s <= i && i < +s.dataset.e)),
        () => { spans.forEach(s => s.classList.remove(api.hl)); setTimeout(() => step(k + 1), 350); });
    };
    step(0);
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
window.LEARN = { render, renderPoint, renderEasy, renderCommon, renderFill, pointsOf, stop: () => { clearInterval(timer); ftok++; if (window.LEARN._stopPoint) window.LEARN._stopPoint(); if (rec && rec.state === "recording") rec.stop(); } };
})();
