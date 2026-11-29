document.documentElement.classList.add("js");

const aboutSection = document.querySelector("#about");

if (aboutSection && "IntersectionObserver" in window) {
  const aboutObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        aboutSection.classList.add("is-visible");
        observer.unobserve(aboutSection);
      }
    });
  }, { threshold: 0.15 });

  aboutObserver.observe(aboutSection);
} else if (aboutSection) {
  aboutSection.classList.add("is-visible");
}

const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const siteHeader = document.querySelector(".site-header");
const navigationToggle = document.querySelector("#navigation-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

function setNavigationOpen(isOpen) {
  if (!siteHeader || !navigationToggle) {
    return;
  }

  siteHeader.classList.toggle("is-menu-open", isOpen);
  navigationToggle.setAttribute("aria-expanded", String(isOpen));
  navigationToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

if (siteHeader && navigationToggle && primaryNavigation) {
  navigationToggle.addEventListener("click", () => {
    const isOpen = navigationToggle.getAttribute("aria-expanded") === "true";
    setNavigationOpen(!isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;

    if (link) {
      const menuWasOpen = navigationToggle.getAttribute("aria-expanded") === "true";
      setNavigationOpen(false);

      if (menuWasOpen) {
        const targetSection = document.querySelector(link.hash);
        const targetHeading = targetSection ? targetSection.querySelector("h1, h2") : null;

        if (targetHeading) {
          targetHeading.setAttribute("tabindex", "-1");
          window.setTimeout(() => targetHeading.focus({ preventScroll: true }), 0);
        }
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigationToggle.getAttribute("aria-expanded") === "true") {
      setNavigationOpen(false);
      navigationToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      setNavigationOpen(false);
    }
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    const navigationLinks = Array.from(primaryNavigation.querySelectorAll("a[href^='#']"));
    const sections = document.querySelectorAll("main section[id]");
    const sectionObserver = new IntersectionObserver((entries) => {
      const currentSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

      if (!currentSection) {
        return;
      }

      navigationLinks.forEach((link) => {
        if (link.hash === `#${currentSection.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] });

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

const backToTopButton = document.querySelector("#back-to-top");

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}
