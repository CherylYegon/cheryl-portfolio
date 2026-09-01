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

// ── Loader Animation ──
const introTl = gsap.timeline({
  onComplete: () => {
    gsap.set(".loader", { display: "none" });
    heroAnimation();
  }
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

// ── Hero Animation ──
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

// ── Navbar ──
const navbar = document.querySelector(".navbar");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar-links a");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 200;
    const sectionHeight = section.offsetHeight;
    const id = section.getAttribute("id");

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

gsap.from(".navbar", {
  opacity: 0,
  y: -20,
  duration: 0.8,
  ease: "power3.out",
  delay: 0.5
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

// ── Skills Animation ──
gsap.from(".skills-header", {
  opacity: 0,
  y: 40,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".skills",
    start: "top 75%"
  }
});

gsap.from(".skill-category", {
  opacity: 0,
  y: 30,
  duration: 0.8,
  stagger: 0.15,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".skills-grid",
    start: "top 80%"
  }
});

// ── Skills Bar Animation ──
ScrollTrigger.create({
  trigger: ".skills-grid",
  start: "top 80%",
  onEnter: () => {
    document.querySelectorAll(".bar-fill").forEach((bar) => {
      bar.classList.add("animate");
    });
  }
});

// ── Projects Animation ──
gsap.from(".project-card", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".projects",
    start: "top 75%"
  }
});

gsap.from(".projects-header", {
  opacity: 0,
  y: 40,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".projects",
    start: "top 80%"
  }
});

// ── Start ──
window.addEventListener("load", () => {
  init();
});