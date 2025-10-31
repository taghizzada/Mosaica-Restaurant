const form = document.getElementById("signup-form");
const successMessage = document.getElementById("success-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  form.style.display = "none";

  // Show the success message
  successMessage.style.display = "block";
});
