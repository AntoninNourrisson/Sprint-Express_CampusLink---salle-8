const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent =
    "Votre saisie est valide. L’envoi des messages sera disponible lorsque le service de contact sera connecté.";
});

form.addEventListener("input", () => {
  status.textContent = "";
});
