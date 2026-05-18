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

// ── Hero Animation ──
const tl = gsap.timeline({ delay: 0.3 });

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