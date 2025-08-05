// Lazy load a sample image or data
document.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded. Ready for dynamic content.");
});

// Simple contact form validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const inputs = this.querySelectorAll("input, textarea");
  let valid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      valid = false;
    }
  });

  const message = document.getElementById("formMessage");
  message.style.color = valid ? "green" : "red";
  message.textContent = valid ? "Form submitted successfully!" : "Please fill in all fields.";
});

// Optional: Simulate loading more content
function loadMore() {
  alert("More project details coming soon!");
}
