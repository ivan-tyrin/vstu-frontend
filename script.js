const button = document.querySelector("button");
const details = document.querySelector("#details");

button.addEventListener("click", () => {
  details.hidden = !details.hidden;
  button.textContent = details.hidden ? "Подробнее" : "Свернуть";
  button.setAttribute("aria-expanded", String(!details.hidden));
});