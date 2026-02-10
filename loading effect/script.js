const loadBtn = document.getElementById("loadBtn");
const loader = document.getElementById("loader");
const message = document.getElementById("message");

loadBtn.addEventListener("click", () => {
  // Show loader
  loader.classList.remove("hidden");
  message.classList.add("hidden");
  loadBtn.disabled = true; // disable button while loading

  // Simulate a delay (like loading data)
  setTimeout(() => {
    loader.classList.add("hidden");
    message.classList.remove("hidden");
    loadBtn.disabled = false;
  }, 3000); // 3 seconds
});
