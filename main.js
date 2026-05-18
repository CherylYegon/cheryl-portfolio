import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// ── Register Plugins ──
gsap.registerPlugin(ScrollTrigger);

// ── Smooth Scroll ──
const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ── Intro / Loader Animation ──
const introTl = gsap.timeline({
  onComplete: () => heroAnimation()
});

function init() {
  introTl.to(".loader__text span", { autoAlpha: 1 })
  introTl.from(".loader__text span", {
    yPercent: 150,
    stagger: 0.125,
    duration: 0.325,
    ease: "power3.inOut"
  });
  introTl.to(".loader__text span", {
    yPercent: 150,
    stagger: 0.125,
    duration: 0.325,
    ease: "power3.inOut"
  }, "+=0.9");
  introTl.to(".loader__slice", {
    yPercent: 100,
    stagger: 0.125,
    duration: 0.6,
    ease: "power3.inOut"
  }, "<0.125");
}

// ── Hero Animation (runs after intro) ──
function heroAnimation() {
  const tl = gsap.timeline({ delay: 0.2 });

  tl.to(".hero-intro", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    })
    .to(".hero-name", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out"
    }, "-=0.4")
    .to(".hero-tagline", {
      opacity: 0.5,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.6")
    .to(".hero-cta", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.4")
    .to(".hero-number", {
      opacity: 1,
      duration: 1.5,
      ease: "power2.out"
    }, "-=0.8");
}

// ── Hero Parallax ──
gsap.to(".hero-bg", {
  yPercent: 30,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

// ── About Animation ──
gsap.from(".about-image", {
  opacity: 0,
  x: -60,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".about",
    start: "top 75%"
  }
});

gsap.from(".about-content", {
  opacity: 0,
  x: 60,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".about",
    start: "top 75%"
  }
});

// ── Start ──
window.addEventListener("load", () => {
  init();
});