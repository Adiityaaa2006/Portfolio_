/* ============================================================
   script.js  —  Aditya Patekar | AIML Portfolio

   This file handles THREE simple things only:
   1. Mobile hamburger menu toggle
   2. Navbar shadow on scroll
   3. Contact form validation
   No animations are used anywhere.
   ============================================================ */


/* ── 1. MOBILE HAMBURGER MENU ──────────────────────────────
   Shows or hides the nav links when the hamburger is clicked
──────────────────────────────────────────────────────────── */

// Get references to the button and the nav list
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

// Toggle the "open" class when hamburger is clicked
hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// Close the menu automatically when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});


/* ── 2. NAVBAR SHADOW ON SCROLL ────────────────────────────
   Adds a subtle shadow to the navbar when user scrolls down
──────────────────────────────────────────────────────────── */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 20) {
    // Add shadow style directly when scrolled
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});


/* ── 3. CONTACT FORM VALIDATION ────────────────────────────
   Checks all fields are filled before allowing submission
──────────────────────────────────────────────────────────── */

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (e) {

  // Prevent the default browser form submission (page reload)
  e.preventDefault();

  // Read and trim whitespace from each field
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // If any field is empty, show error and stop
  if (name === '' || email === '' || message === '') {
    alert('Please fill all fields');
    return;
  }

  // All fields are valid — show success message
  alert('Message sent successfully');

  // Clear the form after successful submission
  contactForm.reset();
});
