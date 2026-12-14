document.documentElement.classList.replace("no-js", "js");

const navMenu = document.getElementById("nav-menu");
const desktopNav = window.matchMedia("(min-width: 56rem)");

function syncNav() {
  if (desktopNav.matches) {
    navMenu.removeAttribute("popover");
  } else {
    navMenu.setAttribute("popover", "auto");
  }
}

desktopNav.addEventListener("change", syncNav);
syncNav();

navMenu.addEventListener("click", (event) => {
  if (
    event.target.closest("a") &&
    typeof navMenu.hidePopover === "function" &&
    navMenu.matches(":popover-open")
  ) {
    navMenu.hidePopover();
  }
});

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const whatsappPhone = "584145211369";

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const message = [
    `Hola Isaac, soy ${data.get("nombre")}.`,
    `Mi correo es ${data.get("email")}.`,
    `Servicio: ${data.get("servicio")}.`,
    "",
    data.get("text"),
  ].join("\n");

  const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();

  formStatus.textContent =
    "Listo: abrimos WhatsApp en una pestaña nueva con tu mensaje preparado. Si no se abrió, escríbeme a ser3051@outlook.com.";
  form.reset();
});

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const header = document.querySelector(".site-header");
if (header) {
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduceMotion.matches && "IntersectionObserver" in window) {
  const targets = document.querySelectorAll(
    ".proof li, .section-head, .card, .about-grid > div, .credential-card, .steps li, .faq-grid > div:first-child, .faq details, .contact-grid > *",
  );
  const groups = new Map();

  for (const element of targets) {
    element.classList.add("reveal");
    const count = (groups.get(element.parentElement) ?? 0) + 1;
    groups.set(element.parentElement, count);
    element.style.setProperty("--reveal-delay", `${Math.min((count - 1) * 70, 280)}ms`);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  targets.forEach((element) => observer.observe(element));
}
