const searchInput = document.querySelector("#resource-search");
const resourceCards = [...document.querySelectorAll(".resource-card")];
const emptyState = document.querySelector("#empty-state");
const passwordDialog = document.querySelector("#password-dialog");
const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#resource-password");
const passwordError = document.querySelector("#password-error");
const RESOURCE_PASSWORD = "bluetoothjammer@1520";
let pendingDestination = null;

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCards = 0;

  resourceCards.forEach((card) => {
    const matches = card.dataset.search.includes(query);
    card.hidden = !matches;
    if (matches) visibleCards += 1;
  });

  emptyState.hidden = visibleCards > 0;
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelectorAll(".card-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    pendingDestination = link.href;
    passwordInput.value = "";
    passwordError.hidden = true;
    passwordDialog.showModal();
    passwordInput.focus();
  });
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value !== RESOURCE_PASSWORD) {
    passwordError.hidden = false;
    passwordInput.select();
    return;
  }

  const destination = pendingDestination;
  pendingDestination = null;
  passwordDialog.close();
  window.open(destination, "_blank", "noopener,noreferrer");
});

document.querySelector("#cancel-access").addEventListener("click", () => {
  passwordDialog.close();
});

passwordDialog.addEventListener("close", () => {
  pendingDestination = null;
  passwordInput.value = "";
  passwordError.hidden = true;
});
