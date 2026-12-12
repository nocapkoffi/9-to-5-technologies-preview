const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function closeMenu() {
  nav?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

menuToggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open") ?? false;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
document.addEventListener("click", event => {
  if (nav?.classList.contains("open") && !nav.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(".section-heading, .service-card, .steps > div, .work-card, .price-card, .benefits > div, .contact-card");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach(element => element.classList.add("reveal"));
  document.documentElement.classList.add("reveal-ready");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => observer.observe(element));
}

const form = document.getElementById("projectForm");
form?.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  // Business WhatsApp number in international digits-only format.
  const phone = "233551315703";
  const message = [
    "Hello 9 to 5 Technologies,", "", "I would like to discuss a project.", "",
    `Name: ${data.get("name")}`, `Business: ${data.get("business")}`,
    `Phone: ${data.get("phone")}`, `Service: ${data.get("service")}`, "",
    "Project details:", data.get("message") || "Not provided"
  ].join("\n");
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
