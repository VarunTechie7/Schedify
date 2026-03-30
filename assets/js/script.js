document.addEventListener("DOMContentLoaded", function () {
  // Handle target content switching
  const switchers = document.querySelectorAll(".option");
  const contentSections = document.querySelectorAll(".target-content");

  switchers.forEach(option => {
    option.addEventListener("click", function () {
      switchers.forEach(o => o.classList.remove("active"));
      this.classList.add("active");

      contentSections.forEach(section => section.classList.remove("active"));
      const targetId = this.id + "-content";
      const targetSection = document.getElementById(targetId);
      if (targetSection) targetSection.classList.add("active");
    });
  });

  // Back to Top Button
  const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

});


document.addEventListener("DOMContentLoaded", () => {
    const particleContainer = document.querySelector(".particles");

    for (let i = 0; i < 20; i++) {
        let particle = document.createElement("div");
        particle.classList.add("particle");
        let size = Math.random() * 10 + 5; // Random size
        let positionX = Math.random() * window.innerWidth;
        let positionY = Math.random() * window.innerHeight;
        let duration = Math.random() * 5 + 3; // Random animation speed

        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.left = positionX + "px";
        particle.style.top = positionY + "px";
        particle.style.animationDuration = duration + "s";

        particleContainer.appendChild(particle);
    }
});

window.addEventListener("scroll", function () {
    let navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled"); // Adds background and shadow when scrolled
    } else {
        navbar.classList.remove("scrolled"); // Transparent at the top
    }
});

const options = document.querySelectorAll(".option");

options.forEach(option => {
    option.addEventListener("click", () => {
        document.querySelector(".option.active").classList.remove("active");
        option.classList.add("active");
    });
});

let scrollY = 0;
let ticking = false;

window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
  requestTick();
});

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateScrollEffect);
    ticking = true;
  }
}

function updateScrollEffect() {
  const row1 = document.querySelector('.row-1');
  const row2 = document.querySelector('.row-2');

  const speed = 0.2;
  row1.style.transform = `translateX(${scrollY * speed}px)`;
  row2.style.transform = `translateX(${-scrollY * speed}px)`;

  ticking = false;
}

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar nav ul li a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });
});

// Auth Modal
const authPopup = document.getElementById("authPopup");
const loginBtn = document.querySelector(".login-btn");
const signupBtn = document.querySelector(".signup-btn");
const getstartBtn = document.querySelector(".get-started");
const closeBtn = document.getElementById("closeAuthPopup");
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const switchToSignup = document.getElementById("switchToSignup");
const switchToLogin = document.getElementById("switchToLogin");

// Open Login
loginBtn.addEventListener("click", () => {
  authPopup.classList.add("show");
  switchToTab("login");
});

// Open Signup
signupBtn.addEventListener("click", () => {
  authPopup.classList.add("show");
  switchToTab("signup");
});

getstartBtn.addEventListener("click", () => {
  authPopup.classList.add("show");
  switchToTab("signup");
});

// Close Popup
closeBtn.addEventListener("click", () => {
  authPopup.classList.remove("show");
});

// Tab Switching
loginTab.addEventListener("click", () => switchToTab("login"));
signupTab.addEventListener("click", () => switchToTab("signup"));
switchToSignup.addEventListener("click", () => switchToTab("signup"));
switchToLogin.addEventListener("click", () => switchToTab("login"));

function switchToTab(tab) {
  if (tab === "login") {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
  } else {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
  }
}

document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();
    const res = await fetch("php/auth/login.php", {
        method: "POST",
        body: new FormData(this),
    });
    const data = await res.json();
    if (data.status === "success") {
        location.reload();
    } else {
        alert(data.message);
    }
});

document.getElementById("signupForm").addEventListener("submit", async function(e) {
    e.preventDefault();
    const res = await fetch("php/auth/signup.php", {
        method: "POST",
        body: new FormData(this),
    });
    const data = await res.json();
    if (data.status === "success") {
        alert("Signup successful! Please login.");
        document.getElementById("openLogin").click();
    } else {
        alert(data.message);
    }
});
