const body = document.body;
const currentPage = body.dataset.page;

const navLinks = document.querySelectorAll("[data-nav]");
navLinks.forEach((link) => {
  if (link.dataset.nav === currentPage) {
    link.classList.add("active");
  }
});

const mobileToggle = document.querySelector("[data-mobile-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");

if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

const revealElements = [...document.querySelectorAll(".reveal")];
revealElements.forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 6, 5) * 90}ms`;
  observer.observe(element);
});

const root = document.documentElement;
let ticking = false;
let scrollResetTimeout;

const updateScrollMotion = () => {
  const scrollTop = window.scrollY || window.pageYOffset;
  const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const progress = Math.min(scrollTop / scrollable, 1);
  const heroShift = Math.min(scrollTop * 0.08, 28);
  const orbShift = Math.min(scrollTop * 0.18, 56);

  root.style.setProperty("--scroll-progress", progress.toFixed(4));
  root.style.setProperty("--hero-shift", `${heroShift.toFixed(2)}px`);
  root.style.setProperty("--orb-shift", `${orbShift.toFixed(2)}px`);
};

const requestScrollMotion = () => {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    updateScrollMotion();
    ticking = false;
  });
};

window.addEventListener(
  "scroll",
  () => {
    requestScrollMotion();
    body.classList.add("is-scrolling");
    window.clearTimeout(scrollResetTimeout);
    scrollResetTimeout = window.setTimeout(() => {
      body.classList.remove("is-scrolling");
    }, 140);
  },
  { passive: true }
);

window.addEventListener("resize", requestScrollMotion, { passive: true });
updateScrollMotion();

const contactForm = document.querySelector("[data-contact-form]");
const contactNotice = document.querySelector("[data-contact-notice]");

if (contactForm && contactNotice) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    contactNotice.textContent = name
      ? `Thanks ${name}, your message has been prepared. Connect your preferred email handler or backend to send submissions live.`
      : "Your message has been prepared. Connect your preferred email handler or backend to send submissions live.";
    contactNotice.classList.remove("hidden");
    contactForm.reset();
  });
}
