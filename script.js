// Select all sections by their IDs
const sections = document.querySelectorAll("section");

// Options for the observer
const options = {
  threshold: 0.2 // يظهر التأثير لما 20% من السيكشن يبان
};

// Intersection Observer
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target); // علشان ميتكررش كل مرة
    }
  });
}, options);

// Apply observer on each section
sections.forEach(section => {
  observer.observe(section);
});
// End of script.js

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.innerHTML = navLinks.classList.contains("active")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

const menuIcon = document.getElementById("menu-icon");
const navList = document.getElementById("nav-list");

menuIcon.addEventListener("click", () => {
  navList.classList.toggle("show");
});


