const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");

function updateHeader() {
  header.dataset.elevated = window.scrollY > 8 ? "true" : "false";
}

menuButton.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const animatedSections = document.querySelectorAll(
  ".intro-band, .eligibility, .requirements-band, .process"
);

const revealItems = document.querySelectorAll(
  [
    "main img",
    "main h1",
    "main h2",
    "main h3",
    "main p",
    "main li",
    "main blockquote",
    ".hero-actions",
    ".contact-links a",
    ".site-footer strong",
    ".site-footer span",
  ].join(", ")
);

revealItems.forEach((item, index) => {
  item.classList.add("reveal-item");
  item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  animatedSections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  animatedSections.forEach((section) => section.classList.add("is-visible"));
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
