
const container = document.getElementById("title");

const text = container.textContent;
container.textContent = "";

for (let i = 0; i < text.length; i++) {
  const span = document.createElement("span");
  span.className = "letter";
  span.innerHTML = text[i] === " " ? "&nbsp;" : text[i];

  span.addEventListener("pointerenter", () => {
    span.classList.remove("bounce");
    void span.offsetWidth;     
    span.classList.add("bounce");
  });

  span.addEventListener("animationend", () => {
    span.classList.remove("bounce");
  });

  container.appendChild(span);
}
