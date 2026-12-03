const reservationForm = document.querySelector("#lead-form");

if (!(reservationForm instanceof HTMLFormElement)) {
  throw new Error("No se encontró el formulario de reserva.");
}

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(reservationForm);
  const goal = String(formData.get("goal") || "").trim();
  const message = [
    "Hola Sport Fitness, quiero reservar una clase gratuita.",
    `Nombre: ${formData.get("name")}`,
    `Teléfono: ${formData.get("phone")}`,
    `Disciplina: ${formData.get("discipline")}`,
    `Horario preferido: ${formData.get("schedule")}`,
    goal ? `Objetivo: ${goal}` : "",
  ].filter(Boolean).join("\n");
  const whatsappUrl = new URL("https://wa.me/573234450547");
  whatsappUrl.searchParams.set("text", message);

  window.location.assign(whatsappUrl.toString());
});
