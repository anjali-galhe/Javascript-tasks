const textarea = document.getElementById("textInput");
const countDisplay = document.getElementById("count");

textarea.addEventListener("input", () => {
  countDisplay.textContent = textarea.value.length;
});
