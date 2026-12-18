// Sri Chandana Portfolio JavaScript

// Typing Effect
const typingText = document.querySelector(".typing-text");

const words = [
  "Web Developer",
  "Frontend Developer",
  "Creative Designer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
  if (!typingText) return;

  const currentWord = words[wordIndex];

  if (!deleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typingEffect, 1200);
      return;
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typingEffect, deleting ? 60 : 120);
}

typingEffect();

// Scroll Reveal Effect
const revealElements = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill all the fields!");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address!");
      return;
    }

    alert("Thank you, " + name + "! Your message is ready.");
    contactForm.reset();
  });
}

// Back To Top Button
const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", function() {
    backToTop.style.display =
      window.scrollY > 300 ? "block" : "none";
  });

  backToTop.addEventListener("click", function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Current Year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}