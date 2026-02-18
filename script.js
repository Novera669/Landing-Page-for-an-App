const toggle = document.getElementById("themeToggle");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Reusable Modal Function
function showModal(message) {
  modalText.innerText = message;
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

// Buttons
document.getElementById("startTrial")
  .addEventListener("click", () => {
    showModal("🚀 Your free trial has started!");
  });

document.getElementById("getStarted")
  .addEventListener("click", () => {
    showModal("🎉 Welcome! Let’s build smarter together.");
  });

document.querySelectorAll(".selectPlan").forEach(button => {
  button.addEventListener("click", (e) => {
    const plan = e.target.closest(".price").dataset.plan;
    showModal(`✅ You selected the ${plan} plan.`);
  });
});

// Scroll animation
const sections = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));