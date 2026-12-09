import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
let ctx: gsap.Context | null = null;

function initLenis() {
  if (lenis || reduce()) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis;
}

function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const onDark = header.dataset.onDark === 'true';
  let lastY = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    const scrolled = y > 40;
    header.classList.toggle('is-scrolled', scrolled);
    header.classList.toggle('is-light', onDark && !scrolled);
    const hide = y > lastY && y > 400 && !document.documentElement.classList.contains('menu-open');
    header.classList.toggle('is-hidden', hide);
    lastY = y;
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
  return () => window.removeEventListener('scroll', update);
}

function initReveals() {
  ctx = gsap.context(() => {
    if (reduce()) return;

    // Hero entrance
    const hero = document.querySelector('[data-hero]');
    if (hero) {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('[data-hero-media]', { scale: 1.18 }, { scale: 1, duration: 2.6, ease: 'power3.out' }, 0)
        .to('[data-hero] .split-line > span', { y: 0, duration: 1.5, stagger: 0.1 }, 0.35)
        .fromTo('[data-hero-fade]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.12 }, 0.9);

      // Desktop: the video sits in a framed window (see HomePage.astro)
      const framed = window.matchMedia('(min-width: 1024px)').matches;
      if (framed) {
        tl.fromTo(
          '[data-hero-frame]',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(-20px -20px -20px -20px)', duration: 1.8, ease: 'expo.inOut' },
          0,
        );
      }

      gsap.to('[data-hero-media]', {
        yPercent: framed ? 4 : 14,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('[data-hero-content]', {
        yPercent: -30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
    }

    // Split headings (outside hero)
    gsap.utils.toArray<HTMLElement>('[data-split]:not([data-hero] [data-split])').forEach((el) => {
      gsap.to(el.querySelectorAll('.split-line > span'), {
        y: 0,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: el, start: 'top 85%' },
      });
    });

    // Generic fade-up
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      onEnter: (els) =>
        gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, overwrite: true }),
    });

    // Image curtain reveal
    gsap.utils.toArray<HTMLElement>('[data-reveal-img]').forEach((el) => {
      const img = el.querySelector('img');
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } });
      tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.inOut' });
      if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0);
    });

    // Parallax
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const amount = parseFloat(el.dataset.parallax || '12');
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });

    // Counters
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const end = parseFloat(el.dataset.count || '0');
      const obj = { v: 0 };
      gsap.to(obj, {
        v: end,
        duration: 1.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
      });
    });

    // Horizontal marquee
    gsap.utils.toArray<HTMLElement>('[data-marquee]').forEach((el) => {
      const dir = el.dataset.marquee === 'right' ? 1 : -1;
      gsap.fromTo(
        el,
        { xPercent: dir === -1 ? 0 : -20 },
        {
          xPercent: dir === -1 ? -20 : 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });
  });
}

let cleanupHeader: (() => void) | undefined;

function init() {
  document.documentElement.classList.add('js');
  initLenis();
  lenis?.scrollTo(0, { immediate: true });
  cleanupHeader = initHeader();
  initReveals();
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function teardown() {
  ctx?.revert();
  ctx = null;
  cleanupHeader?.();
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', teardown);
