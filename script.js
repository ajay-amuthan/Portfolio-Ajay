const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const menuBtn = document.querySelector(".nav__menu");
const navLinks = document.querySelector(".nav__links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("nav__menu--open");
    navLinks.classList.toggle("nav__links--open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.classList.remove("nav__menu--open");
      navLinks.classList.remove("nav__links--open");
    });
  });
}

// Smooth scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all sections and cards (skip hero as it animates on load)
document.querySelectorAll(".section:not(.section--hero)").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  observer.observe(section);
});

document.querySelectorAll(".card").forEach((card, index) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
  observer.observe(card);
});

document.querySelectorAll(".skills__group").forEach((group, index) => {
  group.style.opacity = "0";
  group.style.transform = "translateX(-20px)";
  group.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
  observer.observe(group);
});

// Navbar scroll effect
let lastScroll = 0;
const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    nav.style.background = "rgba(0, 0, 0, 0.95)";
    nav.style.boxShadow = "0 20px 45px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(99, 102, 241, 0.15) inset";
  } else {
    nav.style.background = "rgba(0, 0, 0, 0.8)";
    nav.style.boxShadow = "0 18px 40px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(99, 102, 241, 0.1) inset";
  }
  
  lastScroll = currentScroll;
});

// Form submission handling
const contactForm = document.querySelector(".contact__form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Add visual feedback
    const submitBtn = contactForm.querySelector(".btn--primary");
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = "Sending...";
    submitBtn.style.opacity = "0.7";
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      submitBtn.textContent = "Message Sent! ✓";
      submitBtn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
      
      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.background = "";
        submitBtn.style.opacity = "1";
        submitBtn.disabled = false;
      }, 2000);
    }, 1500);
  });
}

// Subtle parallax effect to hero image (desktop only)
if (window.innerWidth > 1024) {
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const heroPhoto = document.querySelector(".hero__photo-wrapper");
    
    if (heroPhoto && scrolled < window.innerHeight) {
      heroPhoto.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
  });
}

// Add cursor trail effect (optional, can be disabled for performance)
let mouseX = 0;
let mouseY = 0;
let cursorTrail = [];

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  // Create subtle glow effect at cursor position
  if (Math.random() > 0.95) {
    const glow = document.createElement("div");
    glow.style.position = "fixed";
    glow.style.left = `${mouseX}px`;
    glow.style.top = `${mouseY}px`;
    glow.style.width = "4px";
    glow.style.height = "4px";
    glow.style.background = "radial-gradient(circle, rgba(99, 102, 241, 0.6) 0%, transparent 70%)";
    glow.style.borderRadius = "50%";
    glow.style.pointerEvents = "none";
    glow.style.zIndex = "9999";
    glow.style.transform = "translate(-50%, -50%)";
    glow.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    document.body.appendChild(glow);
    
    setTimeout(() => {
      glow.style.opacity = "0";
      glow.style.transform = "translate(-50%, -50%) scale(2)";
      setTimeout(() => glow.remove(), 500);
    }, 100);
  }
});


