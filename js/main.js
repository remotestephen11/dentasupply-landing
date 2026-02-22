const header = document.getElementById("header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");

const setHeaderState = () => {
  if (!header) return;
  if (window.scrollY > 8) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
};

const closeMenu = () => {
  if (!navMenu || !navToggle) return;
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
};

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

window.addEventListener("scroll", setHeaderState);
setHeaderState();

const faqItems = document.querySelectorAll(".faq-item");
if (faqItems.length) {
  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    button.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      faqItems.forEach((el) => {
        el.classList.remove("active");
        const btn = el.querySelector(".faq-question");
        btn.setAttribute("aria-expanded", "false");
      });
      if (!isActive) {
        item.classList.add("active");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });
}

const form = document.getElementById("contact-form");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const showError = (field, message) => {
  const error = field.closest(".form-field").querySelector(".error-message");
  error.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
};

const validateField = (field) => {
  if (field.type === "checkbox") {
    if (!field.checked) {
      showError(field, "This consent is required.");
      return false;
    }
    showError(field, "");
    return true;
  }

  if (!field.value.trim()) {
    showError(field, "This field is required.");
    return false;
  }

  if (field.type === "email" && !emailPattern.test(field.value)) {
    showError(field, "Enter a valid email address.");
    return false;
  }

  showError(field, "");
  return true;
};

if (form) {
  const fields = form.querySelectorAll("input, select, textarea");
  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    const note = form.querySelector(".form-note");
    if (isValid) {
      note.textContent = "Thank you. Your request has been received.";
      form.reset();
      fields.forEach((field) => showError(field, ""));
    } else {
      note.textContent = "Please review the highlighted fields.";
    }
  });
}
