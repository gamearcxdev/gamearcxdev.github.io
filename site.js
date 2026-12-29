'use strict';
const A = document.currentScript.src.replace(/site\.js.*$/, 'assets/');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const pose = (id, name) => `${A}chars/${id}-${name}.svg`;

/* tap a character: they wave and say hello */
$$('.cast button').forEach(b => {
  const img = $('img', b), rest = img.src, bubble = el('span', { className: 'bubble', textContent: b.dataset.line });
  b.append(bubble);
  let t;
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
      else act.append($('.play').cloneNode(true), el('span', { textContent: 'There are 36 more stories in the game.' }));
      act.append(el('button', { type: 'button', className: 'btn plain', textContent: 'See another choice', onclick: () => start(n, true) }));
    } else act.append(el('button', { type: 'button', className: 'btn', textContent: 'Try again', onclick: () => start(n, true) }));
    const line = el('p', { className: 'line', textContent: c.text, tabIndex: -1 });
    panel.replaceChildren(line, ...(c.lesson ? [el('p', { className: 'lesson', innerHTML: '<strong>What we learned:</strong> ' }, c.lesson)] : []), act);
    line.focus({ preventScroll: true });
  };
  start(0);
}
