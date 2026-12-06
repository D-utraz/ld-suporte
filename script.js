const whatsappNumber = "5551995861597";

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#siteNav");
const year = document.querySelector("#year");

function buildMessage(data) {
  const name = String(data.get("name") || "").trim();
  const equipment = String(data.get("project") || "").trim();
  const details = String(data.get("message") || "").trim();

  return [
    "Oi, Lorenzo! Tudo bem?",
    "",
    `Meu nome é ${name}.`,
    `Preciso de suporte para: ${equipment.toLowerCase()}.`,
    "",
    details,
  ].join("\n");
}

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const data = new FormData(contactForm);
  const message = buildMessage(data);
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  formStatus.textContent = "Abrindo o WhatsApp com sua mensagem pronta…";
  window.open(url, "_blank", "noopener,noreferrer");
});

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  siteNav?.classList.toggle("is-open", !isOpen);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
  });
});

document.addEventListener("click", (event) => {
  if (!siteNav?.classList.contains("is-open")) return;
  if (siteNav.contains(event.target) || menuToggle?.contains(event.target)) return;

  siteNav.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Abrir menu");
});

if (year) year.textContent = new Date().getFullYear();
