const whatsappNumber = "5551995861597";

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#siteNav");
const year = document.querySelector("#year");

function buildMessage(data) {
  return [
    "Oi, Lorenzo! Tudo bem?",
    "",
    `Meu nome é ${data.get("name")}.`,
    `Quero falar sobre este serviço: ${data.get("project").toLowerCase()}.`,
    "",
    data.get("message"),
  ].join("\n");
}

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(contactForm);
  const message = buildMessage(data);
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(url, "_blank", "noopener,noreferrer");

  if (whatsappWindow) {
    formStatus.textContent = "Abrindo uma conversa no WhatsApp…";
  } else {
    formStatus.textContent = "O navegador bloqueou a nova janela. Use o link de WhatsApp nesta página.";
  }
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

if (year) year.textContent = new Date().getFullYear();
