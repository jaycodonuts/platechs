const signupForm = document.getElementById("signupForm");
const statusMessage = document.getElementById("statusMessage");

function setStatus(text, isError = false) {
  statusMessage.textContent = text;
  statusMessage.style.color = isError ? "#d64545" : "#5b2b3a";
}
signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  setStatus("Thanks! Redirecting...");
  setTimeout(() => {
    window.location.href = "auth.html";
  }, 700);
});
