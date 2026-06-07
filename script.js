// ===============================
// TruckDispatch Pro - JavaScript
// ===============================

// SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('.navbar a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});


// ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});


// FAQ ACCORDION (OPEN / CLOSE)
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    // close other items
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // toggle current
    item.classList.toggle("active");
  });
});


// SIMPLE CONTACT FORM VALIDATION
const contactForm = document.querySelector(".contact-form");
const inputs = document.querySelectorAll(".contact-form input, .contact-form textarea");

if (contactForm) {
  const button = contactForm.querySelector("button");

  button.addEventListener("click", function (e) {
    e.preventDefault();

    let valid = true;

    inputs.forEach(input => {
      if (input.value.trim() === "") {
        input.style.border = "2px solid red";
        valid = false;
      } else {
        input.style.border = "1px solid #ddd";
      }
    });

    if (valid) {
      alert("Message sent successfully 🚛");
      inputs.forEach(input => (input.value = ""));
    } else {
      alert("Please fill all fields!");
    }
  });
}


// STICKY HEADER EFFECT
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");

  if (window.scrollY > 50) {
    header.style.background = "rgba(11, 29, 58, 0.98)";
    header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";
  } else {
    header.style.background = "rgba(11, 29, 58, 0.95)";
    header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
  }
});


// SCROLL ANIMATION (FADE-IN EFFECT)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
      entry.target.style.transition = "all 0.6s ease";
    }
  });
}, {
  threshold: 0.1
});

document.querySelectorAll(".service-card, .pricing-card, .testimonial-card, .blog-card").forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  observer.observe(el);
});