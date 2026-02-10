document.getElementById("toastBtn").addEventListener("click", function() {
  let toast = document.getElementById("toast");
  toast.classList.add("show");

  // Remove toast after 3 seconds
  setTimeout(function() {
    toast.classList.remove("show");
  }, 3000);
});
