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
