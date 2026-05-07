const whatsappNumber = "5551995861597";

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

function buildMessage(data) {
  return [
    "Oi, Lorenzo! Tudo bem?",
    "",
    `Meu nome é ${data.get("name")}.`,
    `Quero falar sobre este serviço: ${data.get("project")}.`,
    "",
    data.get("message"),
  ].join("\n");
}

async function copyMessage(message) {
  if (!navigator.clipboard) {
    return false;
  }

  await navigator.clipboard.writeText(message);
  return true;
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(contactForm);
  const message = buildMessage(data);
  const encodedMessage = encodeURIComponent(message);
  const isPlaceholder = whatsappNumber === "5551999999999";

  if (isPlaceholder) {
    const copied = await copyMessage(message).catch(() => false);
    formStatus.textContent = copied
      ? "Mensagem copiada. Agora é só enviar pelo WhatsApp."
      : "Mensagem pronta. Configure seu número no script.js.";
    return;
  }

  const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  window.open(url, "_blank", "noopener,noreferrer");
  formStatus.textContent = "Abrindo WhatsApp.";
});
