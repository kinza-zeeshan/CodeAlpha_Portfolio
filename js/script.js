// ================= MENU =================
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// ================= BUTTONS =================
const hireBtn = document.querySelector(".hire");
const cvBtn = document.querySelector(".cv");

if (hireBtn) {
  hireBtn.onclick = () => {
    window.location.href = "contact.html";
  };
}

if (cvBtn) {
  cvBtn.onclick = () => {
    alert("CV download coming soon!");
  };
}

// ================= TYPING EFFECT =================
const texts = [
  "Frontend Developer",
  "Web Designer"
];

let i = 0;
let j = 0;
let currentText = "";
let deleting = false;

function typingEffect() {
  const element = document.querySelector(".typing");
  if (!element) return;

  currentText = texts[i];

  if (deleting) {
    element.textContent = currentText.substring(0, j--);
  } else {
    element.textContent = currentText.substring(0, j++);
  }

  if (!deleting && j === currentText.length) {
    deleting = true;
    setTimeout(typingEffect, 1000);
    return;
  }

  if (deleting && j === 0) {
    deleting = false;
    i = (i + 1) % texts.length;
  }

  setTimeout(typingEffect, deleting ? 50 : 100);
}

typingEffect();

// ================= SIMPLE FORM ALERT =================
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    form.reset();
  });
}