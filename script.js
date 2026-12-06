
function buildMessage(data) {
  const name = String(data.get("name") || "").trim();
  const equipment = String(data.get("project") || "").trim();
  const details = String(data.get("message") || "").trim();

  return [
    "",
    `Meu nome é ${data.get("name")}.`,
    `Quero falar sobre este serviço: ${data.get("project").toLowerCase()}.`,
    `Meu nome é ${name}.`,
    `Preciso de suporte para: ${equipment.toLowerCase()}.`,
    "",
    data.get("message"),
    details,
  ].join("\n");
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(url, "_blank", "noopener,noreferrer");

  if (whatsappWindow) {
    formStatus.textContent = "Abrindo uma conversa no WhatsApp…";
  } else {
    formStatus.textContent = "O navegador bloqueou a nova janela. Use o link de WhatsApp nesta página.";
  }
  formStatus.textContent = "Abrindo o WhatsApp com sua mensagem pronta…";
  window.open(url, "_blank", "noopener,noreferrer");
});

document.addEventListener("click", (event) => {
  if (!siteNav?.classList.contains("is-open")) return;
  if (siteNav.contains(event.target) || menuToggle?.contains(event.target)) return;

  siteNav.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Abrir menu");
});

if (year) year.textContent = new Date().getFullYear();
