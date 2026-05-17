import { gsap } from "gsap";
import Lenis from "lenis";

const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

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