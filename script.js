// Set the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Toggle the mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Handle the demo contact form.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const visitorName = document.getElementById("name").value.trim();
  formFeedback.textContent = `Thanks, ${visitorName}! Your sample message was received.`;

  contactForm.reset();
});
