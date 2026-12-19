/*
  CONFIGURACIÓN DE CONTACTO IAC
  Sustituye los valores vacíos por los datos oficiales antes de publicar.

  whatsapp: solo dígitos con código de país. Ejemplo de formato México: 5219991234567
  phone: número en formato internacional, por ejemplo +529991234567
  email: correo completo.
  mapsUrl: enlace de Google Maps de la ubicación exacta de la empresa.
  facebook / instagram / otherSocial: URL completa del perfil oficial.
*/
const IAC_CONTACT = {
  whatsapp: "",
  phone: "",
  email: "",
  mapsUrl: "",
  facebook: "",
  instagram: "",
  otherSocial: ""
};

function configureLink(id, url, fallbackText) {
  const element = document.getElementById(id);
  if (!element) return;
  if (url && url.trim()) {
    element.href = url;
    element.classList.remove("link-pending");
  } else {
    element.href = "#";
    element.classList.add("link-pending");
    if (fallbackText) element.textContent = fallbackText;
    element.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Este enlace está pendiente de configuración. Agrega el dato correspondiente en js/script.js.");
    });
  }
}

const whatsappUrl = IAC_CONTACT.whatsapp
  ? `https://wa.me/${IAC_CONTACT.whatsapp.replace(/\\D/g, "")}`
  : "";
configureLink("whatsappLink", whatsappUrl, "WhatsApp");
configureLink("phoneLink", IAC_CONTACT.phone ? `tel:${IAC_CONTACT.phone}` : "", "[Agregar número telefónico]");
configureLink("emailLink", IAC_CONTACT.email ? `mailto:${IAC_CONTACT.email}` : "", "[Agregar correo electrónico]");
configureLink("mapsLink", IAC_CONTACT.mapsUrl, "Ver ubicación en Google Maps");
configureLink("mapButton", IAC_CONTACT.mapsUrl, "Abrir Google Maps →");
configureLink("facebookLink", IAC_CONTACT.facebook, "Facebook");
configureLink("instagramLink", IAC_CONTACT.instagram, "Instagram");
configureLink("otherSocialLink", IAC_CONTACT.otherSocial, "Otra red");

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("nombre").value.trim();
  const email = document.getElementById("correo").value.trim();
  const subject = document.getElementById("asunto").value.trim() || "Consulta desde el sitio web de IAC";
  const message = document.getElementById("mensaje").value.trim();

  if (!this.reportValidity()) return;

  if (IAC_CONTACT.email) {
    const body = `Nombre: ${name}%0ACorreo: ${email}%0A%0AMensaje:%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:${IAC_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    document.getElementById("formFeedback").textContent = "Se abrirá tu aplicación de correo para completar el envío.";
  } else {
    document.getElementById("formFeedback").textContent = "El formulario está listo visualmente. Configura el correo oficial en js/script.js para preparar el envío.";
  }
});
