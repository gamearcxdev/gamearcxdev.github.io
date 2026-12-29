'use strict';
const A = document.currentScript.src.replace(/site\.js.*$/, 'assets/');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const pose = (id, name) => `${A}chars/${id}-${name}.svg`;

/* ---- moving scenery ---- */
const rnd = (() => { let s = 7; return (a, b) => { s = (s * 16807) % 2147483647; return a + (b - a) * (s / 2147483647); }; })();   // same layout on every visit
const svg = (w, h, body, vb = `0 0 ${w} ${h}`) => `<svg width="${w}" height="${h}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const wave = (color, foam) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 150" preserveAspectRatio="none"><path d="M0 30C40 5 80 5 120 30S200 55 240 30 320 5 360 30 440 55 480 30V150H0Z" fill="${color}"/>${foam ? `<path d="M0 30C40 5 80 5 120 30S200 55 240 30 320 5 360 30 440 55 480 30" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7"/>` : ''}</svg>`)}")`;
const STAR = c => `<path d="M12 1l3 7.6 8 .6-6.2 5.1 2 7.900L12 17.8 5.2 22.200l2-7.900L1 9.200l8-.6z" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`;
const BUTTERFLY = c => svg(34, 28, `<g fill="${c}"><ellipse cx="10" cy="9" rx="9" ry="8"/><ellipse cx="24" cy="9" rx="9" ry="8"/><ellipse cx="12" cy="20" rx="6" ry="6"/><ellipse cx="22" cy="20" rx="6" ry="6"/></g><rect x="15.5" y="4" width="3" height="20" rx="1.5" fill="#3b2d6b"/>`);
const FISH = c => svg(74, 44, `<path d="M52 22L73 6v32z" fill="${c}"/><ellipse cx="32" cy="22" rx="28" ry="18" fill="${c}"/><path d="M34 6q9 16 0 32" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none"/><circle cx="17" cy="17" r="5" fill="#fff"/><circle cx="16" cy="17" r="2.6" fill="#3b2d6b"/>`);
const TUFT = f => svg(46, 62, `<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M23 62Q18 40 8 30" stroke="#3f9e5e"/><path d="M23 62Q24 38 ${f ? 23 : 28} 16" stroke="#56b56c"/><path d="M23 62Q30 44 40 36" stroke="#3f9e5e"/></g>${f ? `<g fill="${f}"><circle cx="23" cy="6" r="6"/><circle cx="31" cy="12" r="6"/><circle cx="28" cy="21" r="6"/><circle cx="18" cy="21" r="6"/><circle cx="15" cy="12" r="6"/></g><circle cx="23" cy="14" r="5" fill="#ffcf3f"/>` : ''}`);
const WEED = c => svg(40, 120, `<path d="M20 120C2 95 38 80 20 55S30 20 18 4" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/>`);
const SCENES = {
  breeze(d) {
    const n = innerWidth < 700 ? 9 : 20, fl = ['#ff8fb3', '#fff', '#b79bff', '#ff9d6b', ''];
    for (let i = 0; i < n; i++) put(d, 'tuft', TUFT(fl[i % 5]), { left: i * 100 / n + rnd(0, 3) + '%', animationDelay: -rnd(0, 5) + 's', bottom: rnd(40, 78) + 'px' });
    for (let i = 0; i < 12; i++) put(d, 'petal', '', { top: rnd(8, 78) + '%', background: ['#ff9dbd', '#fff', '#8fdc8a', '#ffd84f'][i % 4], animationDelay: -rnd(0, 18) + 's', animationDuration: rnd(10, 19) + 's' });
    ['#ff7fa8', '#ffb03a', '#8a6bf0'].forEach((c, i) => put(d, 'fly', BUTTERFLY(c), { left: 8 + i * 29 + '%', top: 42 + i * 9 + '%', animationDelay: -i * 5 + 's' }));
  },
  sea(d) {
    for (let i = 0; i < 18; i++) { const s = rnd(8, 30) + 'px'; put(d, 'bub', '', { left: rnd(1, 97) + '%', width: s, height: s, animationDelay: -rnd(0, 14) + 's', animationDuration: rnd(9, 17) + 's' }); }
    ['#ffcf3f', '#ff7f7f', '#ffa24d', '#ff9dcf'].forEach((c, i) => put(d, 'fish' + (i % 2 ? '' : ' back'), FISH(c), { top: [1, 33, 52, 92][i] + '%', animationDelay: -7 * i - 3 + 's', animationDuration: 24 + i * 5 + 's' }));
    for (let i = 0; i < 9; i++) put(d, 'weed', WEED(['#36c98f', '#7bdc6b', '#ff8fb3'][i % 3]), { left: [2, 6, 11, 21, 72, 83, 88, 93, 97][i] + '%', animationDelay: -rnd(0, 6) + 's' });
    put(d, 'sand', '').style.setProperty('--w', wave('#ffe3ae'));
  },
  night(d) {
    for (let i = 0; i < (innerWidth < 700 ? 55 : 120); i++) { const s = rnd(2, 5) + 'px'; put(d, 'star', '', { left: rnd(0, 100) + '%', top: rnd(7, 88) + '%', width: s, height: s, animationDelay: -rnd(0, 5) + 's', animationDuration: rnd(1.2, 3.6) + 's' }); }
    for (let i = 0; i < 16; i++) put(d, 'star big', svg(24, 24, STAR('currentColor')), { left: (i % 2 ? rnd(82, 97) : rnd(1, 15)) + '%', top: 9 + i * 5 + '%', animationDelay: -rnd(0, 5) + 's' });
    for (let i = 0; i < 4; i++) put(d, 'shoot', '', { left: 5 + i * 20 + '%', top: 8 + i * 21 + '%', animationDelay: 1.5 + i * 2.3 + 's' });
    for (let i = 0; i < 10; i++) put(d, 'glow', '', { left: rnd(3, 80) + '%', bottom: rnd(60, 330) + 'px', animationDelay: `${-rnd(0, 14)}s,${-rnd(0, 3)}s` });
    put(d, 'moon', '', { right: '9%', top: '190px' });
  }
};
function put(d, cls, html, style = {}) { const e = el('div', { className: cls, innerHTML: html }); Object.assign(e.style, style); d.append(e); return e; }
$$('[data-scene]').forEach(s => { const d = el('div', { className: 'deco', ariaHidden: 'true' }); SCENES[s.dataset.scene](d); s.prepend(d); });
$$('.waves i').forEach(w => w.style.setProperty('--w', wave(w.dataset.c, true)));
const seen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)));
$$('section').forEach(s => seen.observe(s));

/* tap the scenery: stars at night, bubbles in the sea, flowers in the meadow */
const POP = { night: STAR('#ffe48a'), sea: '<circle cx="12" cy="12" r="9" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="2"/>', breeze: '<g fill="#ff8fb3"><circle cx="12" cy="5" r="4.5"/><circle cx="19" cy="10" r="4.5"/><circle cx="16" cy="18" r="4.5"/><circle cx="8" cy="18" r="4.5"/><circle cx="5" cy="10" r="4.5"/></g><circle cx="12" cy="12" r="4" fill="#ffcf3f"/>' };
if (!calm) $$('[data-scene]').forEach(s => s.addEventListener('click', e => {
  if (e.target.closest('a,button,details,.track,.box')) return;
  const r = s.getBoundingClientRect(), p = el('div', { className: 'pop', innerHTML: svg(38, 38, POP[s.dataset.scene], '0 0 24 24') });
  p.style.left = e.clientX - r.left + 'px'; p.style.top = e.clientY - r.top + 'px';
  s.append(p); setTimeout(() => p.remove(), 900);
}));

/* one button stops all the movement */
const still = $('.motion');
if (still) {
  const set = on => { document.body.classList.toggle('still', on); still.ariaLabel = still.title = on ? 'Start the movement' : 'Stop the movement'; still.innerHTML = svg(22, 22, on ? '<path d="M7 4l13 8-13 8z" fill="currentColor"/>' : '<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/>', '0 0 24 24'); };
  still.onclick = () => set(!document.body.classList.contains('still')); set(false);
}

/* tap a character: they wave and say hello */
$$('.cast button').forEach(b => {
  const img = $('img', b), rest = img.src, shut = pose(b.dataset.id, 'blink'), bubble = el('span', { className: 'bubble', textContent: b.dataset.line });
  b.append(bubble);
  let t;
  if (rest.includes('-rest') && !calm) {
    new Image().src = shut;
    (function blink() { setTimeout(() => { if (img.src === rest && !document.body.classList.contains('still')) { img.src = shut; setTimeout(() => { if (img.src === shut) img.src = rest; }, 140); } blink(); }, 2200 + Math.random() * 4200); })();
  }
  b.addEventListener('click', () => {
    clearTimeout(t); img.src = pose(b.dataset.id, 'wave'); bubble.classList.add('on');
    t = setTimeout(() => { img.src = rest; bubble.classList.remove('on'); }, 2200);
  });
});

/* carousel: swipe, drag, arrows, dots, arrow keys */
$$('.carousel').forEach(c => {
  const track = $('.track', c), slides = $$('figure', track), [prev, next] = $$('.arrow', c);
  let at = -1;
  const go = i => { const s = slides[Math.max(0, Math.min(slides.length - 1, i))]; track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); };
  const dots = slides.map((s, i) => el('button', { type: 'button', onclick: () => go(i), ariaLabel: `Picture ${i + 1}: ${$('figcaption', s).textContent}` }));
  $('.dots', c).append(...dots);
  const sync = () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    const d = slides.map(s => Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid)), i = d.indexOf(Math.min(...d));
    if (i === at) return;
    at = i;
    slides.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((b, k) => b.setAttribute('aria-current', k === i));
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
  };
  track.scrollLeft = slides[1].offsetLeft - (track.clientWidth - slides[1].offsetWidth) / 2;   // open on the second picture, so both neighbours show
  track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1);
  track.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); go(at + k); } });
  let x0 = null, s0, moved;
  track.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { x0 = e.clientX; s0 = track.scrollLeft; moved = false; } });
  addEventListener('pointermove', e => { if (x0 === null) return; if (Math.abs(e.clientX - x0) > 4) { moved = true; track.classList.add('drag'); } track.scrollLeft = s0 + x0 - e.clientX; });
  addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = x0 - e.clientX; x0 = null;
    if (!moved) { const f = e.target.closest?.('figure'); if (f && track.contains(f)) go(slides.indexOf(f)); return; }
    const from = slides.findIndex(s => Math.abs(s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2 - s0) < s.offsetWidth / 2);
    go(Math.abs(dx) > 60 && at === from ? from + Math.sign(dx) : at);
    setTimeout(() => track.classList.remove('drag'), calm ? 0 : 450);
  });
});

/* trailer loads from YouTube only after a click */
$$('.video').forEach(v => v.addEventListener('click', () => {
  v.replaceWith(el('div', { className: 'video' }, el('iframe', { src: 'https://www.youtube-nocookie.com/embed/7nbSiSFC_BI?autoplay=1&rel=0', title: 'WonderSteps trailer, 30 seconds', allow: 'autoplay; encrypted-media; picture-in-picture', allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin' })));
}));

/* badges */
const about = $('.about');
$$('.shelf button').forEach(b => b.addEventListener('click', () => {
  $$('.shelf button').forEach(o => o.setAttribute('aria-pressed', o === b));
  const d = b.dataset;
  about.replaceChildren(el('h3', { textContent: d.story }), el('p', { textContent: d.text }), el('q', { textContent: d.ask }));
}));

/* three real stories from the game; the words are the game's own */
const STORIES = [
  { title: 'Sam Falls Down', bg: 'lawn', cast: { hero: ['daughter', 'think', 30], sam: ['friend_a', 'fallen', 62] },
    ask: 'Oh no! Sam fell down while playing. What should you do?',
    choices: [
      { icon: 'laugh', label: 'Laugh at Sam.', steps: [{ hero: ['laugh'] }, { hero: ['worried'] }], text: 'Oh dear! Sam is hurt, and you’re laughing at him. That makes Sam feel even worse. Do you think there’s a kinder thing you can do?' },
      { icon: 'help', label: 'Help Sam up.', steps: [{ hero: ['help', 42], say: ['hero', 'Sam, are you okay?'] }, { hero: ['cheer', 40], sam: ['cheer'], say: ['sam', 'Thanks!'], fx: 1 }], text: 'You helped Sam up and made sure he was okay. Sam was happy to have a friend like you!', lesson: 'Be the friend you wish you had.' },
      { icon: 'ball', label: 'Leave Sam and go play.', steps: [{ hero: ['rest', -20] }], text: 'You walk away, but Sam is still lying on the ground. He needs a helping hand! Should you leave your friend like that?' }
    ] },
  { title: 'The Last Cookie', bg: 'kitchen', cast: { hero: ['daughter', 'think', 28], joel: ['son', 'think', 72] }, props: { cookie: [50, 52] },
    ask: 'There’s only one cookie left, and you and your brother both want it. What could you do?',
    choices: [
      { icon: 'half_cookie', label: 'Break it in half and share.', steps: [{ cookie: null, cookie_half_l: [48, 52], cookie_half_r: [52, 52], say: ['hero', 'Half for you and half for me.'] }, { cookie_half_l: [36, 26], cookie_half_r: [64, 26], hero: ['cheer'], joel: ['cheer'], say: ['joel', 'Thanks! That’s fair.'], fx: 1 }], text: 'You both got to enjoy some of the cookie.', lesson: 'Sharing is caring.' },
      { icon: 'cookie', label: 'Eat it all.', steps: [{ cookie: [34, 26] }, { cookie: null, hero: ['worried'], joel: ['sad'] }], text: 'The cookie is gone, and your brother didn’t get any. When you both want the last one, it’s kind to think about sharing.' },
      { icon: 'heart', label: 'Give it all to your brother.', steps: [{ cookie: [66, 26], say: ['hero', 'You can have the whole cookie.'] }, { cookie: null, joel: ['cheer'], hero: ['rest'], say: ['joel', 'Really? Thank you!'], fx: 1 }], text: 'That was very kind of you. Your brother was happy to have the cookie.', lesson: 'Sharing is caring.' }
    ] },
  { title: 'Knock, Knock!', bg: 'living_room', cast: { dad: ['father', 'rest', -20], hero: ['daughter', 'think', 48] },
    ask: 'Knock, knock, knock! Someone is at the door. What should you do?',
    choices: [
      { icon: 'door', label: 'Open the door and let the person in.', steps: [{ hero: ['rest', 66], say: ['hero', 'Come in!'] }, { hero: ['worried', 48] }], text: 'Wait! Don’t open the door by yourself. You may not know who is outside. Step away from the door and tell a grown-up you trust.' },
      { icon: 'talk', label: 'Keep the door closed and tell Dad.', steps: [{ hero: ['help', 36], say: ['hero', 'Dad, someone’s at the door.'] }, { dad: ['rest', 66], hero: ['cheer', 36], say: ['dad', 'Thanks for telling me.'], fx: 1 }], text: 'You kept the door closed and told Dad. Dad went to see who was there.', lesson: 'Smart kids let grown-ups handle strangers.' }
    ] }
];
const game = $('.game');
if (game) {
  const stage = $('.stage', game), panel = $('.panel', game);
  let story, who, props, timer;
  const tabs = STORIES.map((s, i) => el('button', { type: 'button', textContent: s.title, onclick: () => start(i) }));
  $('.tabs', game).append(...tabs);
  const setProp = (name, v) => {
    if (!v) { if (props[name]) props[name].style.opacity = 0; return; }
    if (!props[name]) { props[name] = el('img', { className: 'prop', src: `${A}icons/${name}.svg`, alt: '' }); props[name].style.cssText = 'left:50%;bottom:52%'; stage.append(props[name]); props[name].offsetWidth; }
    Object.assign(props[name].style, { left: v[0] + '%', bottom: v[1] + '%', opacity: 1 });
  };
  const apply = step => {
    $$('.bubble', stage).forEach(b => b.remove());
    for (const [k, v] of Object.entries(step)) {
      if (k === 'say') { const b = el('span', { className: 'bubble', textContent: v[1] }); who[v[0]].box.append(b); b.offsetWidth; b.classList.add('on'); }
      else if (k === 'fx') { if (!calm) for (let i = 0; i < 9; i++) { const h = el('img', { className: 'fx', src: `${A}icons/heart.webp`, alt: '' }); h.style.cssText = `left:${22 + i * 7}%;bottom:${35 + (i * 37) % 25}%;animation-delay:${(i * 53) % 60 / 100}s`; stage.append(h); setTimeout(() => h.remove(), 2600); } }
      else if (who[k]) { who[k].img.src = pose(who[k].id, v[0]); if (v[1] != null) who[k].box.style.left = v[1] + '%'; }
      else setProp(k, v);
    }
  };
  const ask = focus => {
    const box = el('div', { className: 'choices' }, ...story.choices.map(c => el('button', { type: 'button', onclick: () => choose(c) }, el('img', { src: `${A}icons/${c.icon}.webp`, alt: '' }), c.label)));
    panel.replaceChildren(el('p', { className: 'line', textContent: story.ask }), box);
    if (focus) $('button', box).focus({ preventScroll: true });
  };
  const start = (i, focus) => {
    clearTimeout(timer); story = STORIES[i]; who = {}; props = {};
    tabs.forEach((t, k) => t.setAttribute('aria-pressed', k === i));
    stage.replaceChildren(); stage.style.backgroundImage = `url(${A}scenes/${story.bg}.svg)`;
    for (const [k, [id, p, x]] of Object.entries(story.cast)) {
      const img = el('img', { src: pose(id, p), alt: '' }), box = el('div', { className: 'who' + (id === 'father' ? ' adult' : '') }, img);
      box.style.left = x + '%'; stage.append(box); who[k] = { id, img, box };
    }
    for (const [k, v] of Object.entries(story.props || {})) setProp(k, v);
    for (const c of story.choices) for (const s of c.steps) for (const k in s) if (who[k]) new Image().src = pose(who[k].id, s[k][0]);
    ask(focus);
  };
  const choose = c => {
    clearTimeout(timer); apply(c.steps[0]);
    if (c.steps[1]) timer = setTimeout(() => apply(c.steps[1]), 1700);
    const n = STORIES.indexOf(story), act = el('div', { className: 'actions' });
    if (c.lesson) {
      if (n + 1 < STORIES.length) act.append(el('button', { type: 'button', className: 'btn', textContent: `Next story: ${STORIES[n + 1].title}`, onclick: () => start(n + 1, true) }));
      else act.append($('.play').cloneNode(true), el('span', { textContent: 'The game has 36 more stories.' }));
      act.append(el('button', { type: 'button', className: 'btn plain', textContent: 'See another choice', onclick: () => start(n, true) }));
    } else act.append(el('button', { type: 'button', className: 'btn', textContent: 'Try again', onclick: () => start(n, true) }));
    const line = el('p', { className: 'line', textContent: c.text, tabIndex: -1 });
    panel.replaceChildren(line, ...(c.lesson ? [el('p', { className: 'lesson', innerHTML: '<strong>What we learned:</strong> ' }, c.lesson)] : []), act);
    line.focus({ preventScroll: true });
  };
  start(0);
}
