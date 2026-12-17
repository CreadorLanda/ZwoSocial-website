import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { startLiquid } from './liquid';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DESKTOP = '(min-width: 901px)';

let lenis: Lenis | null = null;

/* ------------------------------------------------------------------ */
/* Interactions that work with or without motion                       */
/* ------------------------------------------------------------------ */

function navShadow() {
  const nav = $('[data-nav]');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function anchors() {
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const target = id === '#top' ? document.body : $(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: id === '#top' ? 0 : -64, duration: 1.4 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  });
}

function faq() {
  const items = $$('[data-faq]');
  items.forEach((item) => {
    const btn = $<HTMLButtonElement>('button', item)!;
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('open');
      items.forEach((o) => {
        o.classList.remove('open');
        $('button', o)!.setAttribute('aria-expanded', 'false');
      });
      if (open) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
      setTimeout(() => ScrollTrigger.refresh(), 500);
    });
  });
}

function roadmapMore() {
  const btn = $<HTMLButtonElement>('[data-more]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    $$('.more').forEach((li, k) => {
      li.hidden = !open;
      if (open && !reduced) gsap.from(li, { opacity: 0, y: 12, duration: 0.5, delay: k * 0.07, ease: 'power3.out' });
    });
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? btn.dataset.lessLabel! : btn.dataset.moreLabel!;
    ScrollTrigger.refresh();
  });
}

/** Ciphertext that keeps re-rolling while it's on screen. */
function cipher() {
  const el = $('[data-cipher]');
  if (!el) return;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
  const len = 900;
  let text = Array.from({ length: len }, () => chars[(Math.random() * chars.length) | 0]);
  el.textContent = text.join('');
  if (reduced) return;
  let timer: number | undefined;
  const tick = () => {
    for (let k = 0; k < 40; k++) text[(Math.random() * len) | 0] = chars[(Math.random() * chars.length) | 0];
    el.textContent = text.join('');
  };
  new IntersectionObserver(([e]) => {
    window.clearInterval(timer);
    if (e.isIntersecting) timer = window.setInterval(tick, 90);
  }).observe(el);
}

/* ------------------------------------------------------------------ */
/* Motion                                                              */
/* ------------------------------------------------------------------ */

/** Wrap every word in a span so headings can blur in word by word. */
function splitWords(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    node.textContent!.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) frag.append(part);
      else {
        const s = document.createElement('span');
        s.className = 'word';
        s.textContent = part;
        frag.append(s);
      }
    });
    node.replaceWith(frag);
  });
  return $$('.word', el);
}

function smoothScroll() {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function headings() {
  $$('[data-split]').forEach((el) => {
    const words = splitWords(el);
    if (el.dataset.split === 'load') return;
    gsap.fromTo(
      words,
      { opacity: 0.08, filter: 'blur(12px)', y: 16 },
      {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 58%', scrub: 0.6 },
      },
    );
  });
}

function reveals() {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(
        els,
        { opacity: 0, y: 40, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.09, ease: 'power3.out', clearProps: 'filter,transform' },
      ),
  });
}

function hero(mm: gsap.MatchMedia) {
  const words = $$('[data-split="load"] .word');
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo('[data-hero] .liquid', { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
    .from('[data-nav]', { y: -30, opacity: 0, duration: 0.9 }, 0.2)
    .fromTo(words, { opacity: 0, filter: 'blur(16px)', y: 30 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.2, stagger: 0.045 }, 0.25)
    .from('[data-hero-in]', { y: 18, opacity: 0, filter: 'blur(8px)', duration: 0.9, stagger: 0.09 }, 0.55)
    .from('[data-hero-front]', { y: 260, rotateX: 18, rotateY: -14, opacity: 0, duration: 1.6, ease: 'expo.out' }, 0.45)
    .from('[data-hero-back]', { y: 300, x: 60, rotate: 6, opacity: 0, duration: 1.7, ease: 'expo.out' }, 0.6)
    .from('[data-hero-bubble]', { y: 12, opacity: 0, scale: 0.94, duration: 0.6, stagger: 0.16 }, 1.3)
    .from('[data-hero-note]', { y: 30, opacity: 0, scale: 0.88, filter: 'blur(10px)', duration: 0.9, stagger: 0.18 }, 1.25);

  tl.add(() => {
    $$('[data-hero-note]').forEach((n, i) =>
      gsap.to(n, { y: '+=12', duration: 3 + i * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
    );
  });

  mm.add(DESKTOP, () => {
    // 3D tilt that follows the pointer, a little more on the notes for depth
    const hero = $('[data-hero]')!;
    const front = $('[data-hero-front]')!;
    const back = $('[data-hero-back]')!;
    const fx = gsap.quickTo(front, 'rotationY', { duration: 1.2, ease: 'power3.out' });
    const fy = gsap.quickTo(front, 'rotationX', { duration: 1.2, ease: 'power3.out' });
    const bx = gsap.quickTo(back, 'x', { duration: 1.4, ease: 'power3.out' });
    const by = gsap.quickTo(back, 'y', { duration: 1.4, ease: 'power3.out' });
    const notes = $$('[data-hero-note]').map((n) => ({
      x: gsap.quickTo(n, 'x', { duration: 1, ease: 'power3.out' }),
    }));
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      fx(px * 14);
      fy(-py * 10);
      bx(-px * 26);
      by(-py * 18);
      notes.forEach((n, i) => n.x(px * (i ? -36 : 36)));
    };
    hero.addEventListener('pointermove', move);

    const s = gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
    });
    s.to('[data-hero-copy]', { y: -120, opacity: 0.2, ease: 'none' }, 0)
      .to('[data-hero-stage]', { y: -60, ease: 'none' }, 0)
      .to('[data-hero] .liquid', { yPercent: 12, ease: 'none' }, 0);
    return () => hero.removeEventListener('pointermove', move);
  });
}

function story(mm: gsap.MatchMedia) {
  mm.add(DESKTOP, () => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '[data-story] .stage', start: 'top 85%', end: 'center 45%', scrub: 0.8 },
    });
    tl.from('[data-story-tile]', { scale: 0.85, opacity: 0.4, ease: 'none' }, 0)
      .from('[data-story-a]', { x: 300, y: 120, rotate: -16, ease: 'none' }, 0)
      .from('[data-story-b]', { x: -320, y: 200, rotate: 14, opacity: 0, ease: 'none' }, 0.1);
  });
}

function deal() {
  gsap.fromTo(
    '[data-deal-panel]',
    { scale: 0.9, borderRadius: 64 },
    { scale: 1, borderRadius: 32, ease: 'none', scrollTrigger: { trigger: '[data-deal]', start: 'top 95%', end: 'top 30%', scrub: 0.6 } },
  );
}

function features(mm: gsap.MatchMedia) {
  mm.add(DESKTOP, () => {
    const flips = $$('[data-flip]');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '[data-features] .inner', start: 'top top', end: '+=120%', scrub: 0.8, pin: true },
    });
    flips.forEach((f, i) => {
      const inner = $('.flip-inner', f)!;
      const dx = f.classList.contains('f0') || f.classList.contains('f2') ? 120 : -120;
      tl.from(f, { x: dx, y: i < 2 ? 80 : -80, scale: 0.6, opacity: 0, ease: 'power2.out', duration: 1 }, i * 0.15);
      tl.to(inner, { rotateY: 180, ease: 'power2.inOut', duration: 1 }, 1 + i * 0.25);
    });
    tl.to({}, { duration: 0.5 });
  });
}

function how(mm: gsap.MatchMedia) {
  const steps = $$('[data-how-step]');
  const copies = $$('[data-how-copy]');
  const screens = $$('[data-how-screen]');
  const bars = $$('[data-how-bar] b');
  const typeEl = $('[data-type]')!;
  const full = typeEl.dataset.type!;
  const sent = $('[data-how-sent]')!;
  const enc = $('.enc')!;
  const chars = Array.from(full);

  gsap.set([steps.slice(1), copies.slice(1), screens.slice(1)], { opacity: 0 });
  gsap.set([sent, enc], { opacity: 0, y: 10 });

  const swap = (tl: gsap.core.Timeline, from: number, to: number, at: number) => {
    tl.to([steps[from], copies[from]], { opacity: 0, y: -30, filter: 'blur(8px)', duration: 0.5 }, at)
      .fromTo([steps[to], copies[to]], { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5 }, at + 0.15)
      .to(screens[from], { opacity: 0, scale: 0.96, filter: 'blur(6px)', duration: 0.5 }, at)
      .fromTo(screens[to], { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.5 }, at + 0.1);
  };

  mm.add('all', () => {
    const proxy = { n: 0 };
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: '[data-how]', start: 'top top', end: '+=300%', scrub: 0.6, pin: true },
    });
    tl.to(proxy, {
      n: chars.length,
      duration: 1,
      ease: 'none',
      onUpdate: () => (typeEl.textContent = chars.slice(0, Math.round(proxy.n)).join('')),
    }, 0)
      .to(bars[0], { scaleX: 1, duration: 1.5, ease: 'none' }, 0)
      .set(typeEl, { textContent: '' }, 1.05)
      .to(sent, { opacity: 1, y: 0, duration: 0.25 }, 1.05)
      .to(enc, { opacity: 1, y: 0, duration: 0.25 }, 1.2);
    swap(tl, 0, 1, 1.6);
    tl.to(bars[1], { scaleX: 1, duration: 1.4, ease: 'none' }, 1.8);
    swap(tl, 1, 2, 3.2);
    tl.from('[data-how-lock]', { y: -40, opacity: 0, scale: 0.9, duration: 0.5, ease: 'back.out(1.6)' }, 3.5)
      .to(bars[2], { scaleX: 1, duration: 1.2, ease: 'none' }, 3.4);
  });
}

/** Lives: one phone, four modes. Desktop scrubs through them while pinned;
    elsewhere they cycle on a timer while the section is on screen. */
function lives(mm: gsap.MatchMedia | null) {
  const root = $('[data-lives]');
  if (!root) return;
  const modes = $$<HTMLButtonElement>('[data-lives-mode]', root);
  const scenes = $$('[data-lives-scene]', root);
  const caps = $$('[data-lives-cap]', root);
  let cur = 0;
  const set = (i: number, p = 0) => {
    modes.forEach((m, k) => m.style.setProperty('--p', String(k < i ? 1 : k === i ? p : 0)));
    if (i === cur) return;
    cur = i;
    [modes, scenes, caps].forEach((list) => list.forEach((el, k) => el.classList.toggle('on', k === i)));
    modes.forEach((m, k) => m.setAttribute('aria-pressed', String(k === i)));
  };

  let st: ScrollTrigger | null = null;
  modes.forEach((m, i) =>
    m.addEventListener('click', () => {
      if (st) {
        const y = st.start + ((i + 0.5) / modes.length) * (st.end - st.start);
        lenis ? lenis.scrollTo(y, { duration: 1.2 }) : window.scrollTo({ top: y, behavior: 'smooth' });
      } else set(i, 1);
    }),
  );

  if (!mm) return;
  mm.add(DESKTOP, () => {
    st = ScrollTrigger.create({
      trigger: '[data-lives-stage]',
      start: 'center center',
      end: '+=260%',
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const n = modes.length;
        const x = Math.min(self.progress * n, n - 0.0001);
        set(Math.floor(x), x - Math.floor(x));
      },
    });
    gsap.from('[data-lives] .float', {
      scale: 0.8, opacity: 0, y: 30, stagger: 0.2, duration: 0.8, ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '[data-lives-stage]', start: 'top 70%' },
    });
    return () => { st = null; };
  });
  mm.add('(max-width: 900px)', () => {
    const t0 = { v: 0 };
    const tick = gsap.to(t0, {
      v: 1, duration: 3.6, ease: 'none', repeat: -1, paused: true,
      onUpdate: () => set(cur, t0.v),
      onRepeat: () => set((cur + 1) % modes.length, 0),
    });
    const io = ScrollTrigger.create({ trigger: root, start: 'top 80%', end: 'bottom 20%', onToggle: (s) => (s.isActive ? tick.play() : tick.pause()) });
    return () => { tick.kill(); io.kill(); };
  });
}


function showcase(mm: gsap.MatchMedia) {
  const root = $('[data-show]');
  if (!root) return;
  $$('[data-show-row]', root).forEach((row) => {
    const dir = Number(row.dataset.showRow);
    gsap.fromTo(row, { xPercent: dir > 0 ? 0 : -25 }, {
      xPercent: dir > 0 ? -25 : 0,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
    });
  });
  mm.add({ desktop: DESKTOP, mobile: '(max-width: 900px)' }, (ctx) => {
    const spread = ctx.conditions!.desktop ? 290 : 105;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: '[data-show] .stage', start: 'top 85%', end: 'center 55%', scrub: 0.8 },
    });
    tl.fromTo('[data-show-phone="left"]', { x: 0, rotate: 0, y: 70, scale: 0.9 }, { x: -spread, rotate: -9, y: 40, scale: 1, ease: 'power1.out' }, 0)
      .fromTo('[data-show-phone="right"]', { x: 0, rotate: 0, y: 70, scale: 0.9 }, { x: spread, rotate: 9, y: 40, scale: 1, ease: 'power1.out' }, 0)
      .fromTo('[data-show-phone="center"]', { y: 120 }, { y: 0, ease: 'power1.out' }, 0)
      .fromTo('[data-show-sticker]', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.15, ease: 'back.out(2)', duration: 0.4 }, 0.45);
  });
}


function privacy() {
  const tp = $<SVGTextPathElement>('[data-band]');
  if (!tp) return;
  const text = tp.parentElement as unknown as SVGTextElement;
  const half = text.getComputedTextLength() / 4;
  gsap.fromTo(tp, { attr: { startOffset: 0 } }, { attr: { startOffset: -half }, duration: 26, ease: 'none', repeat: -1 });
  const flat = 'M-40 120 C 360 120, 1080 120, 1480 120';
  const curved = 'M-40 60 C 360 260, 1080 260, 1480 60';
  gsap.fromTo(
    ['#band-path', '.privacy .ribbon'],
    { attr: { d: flat } },
    { attr: { d: curved }, ease: 'none', scrollTrigger: { trigger: '.privacy .band', start: 'top 95%', end: 'bottom 40%', scrub: 0.8 } },
  );
}


function roadmapChecks() {
  const checks = $$<SVGElement>('[data-road] .check svg');
  gsap.set(checks, { '--draw': 20 });
  ScrollTrigger.create({
    trigger: '[data-road] .cols',
    start: 'top 75%',
    once: true,
    onEnter: () => checks.forEach((c, i) => gsap.to(c, { '--draw': 0, duration: 0.5, delay: 0.15 + i * 0.06 })),
  });
}

function cta() {
  gsap.fromTo('[data-cta-panel]', { scale: 0.92 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-cta]', start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
  gsap.from('[data-cta-phone]', { y: 200, rotate: 6, ease: 'none', scrollTrigger: { trigger: '[data-cta]', start: 'top 85%', end: 'center 50%', scrub: 0.8 } });
}

/* ------------------------------------------------------------------ */

function init() {
  navShadow();
  anchors();
  faq();
  roadmapMore();
  cipher();
  startLiquid(reduced);

  if (reduced) {
    $$('[data-reveal]').forEach((el) => (el.style.opacity = '1'));
    lives(null);
    const typeEl = $('[data-type]');
    if (typeEl) typeEl.textContent = typeEl.dataset.type!;
    return;
  }

  smoothScroll();
  const mm = gsap.matchMedia();
  headings();
  hero(mm);
  story(mm);
  deal();
  features(mm);
  how(mm);
  lives(mm);
  showcase(mm);
  privacy();
  roadmapChecks();
  cta();
  reveals();

  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

init();
