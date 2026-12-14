const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Fade sections in as they scroll into view
document.documentElement.classList.add("js");
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("visible");
        el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach((item, i) => {
    item.style.transitionDelay = `${(i % 3) * 90}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Contact form: send through FormSubmit without leaving the page
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = contactForm.querySelector(".form-submit");
    const buttonText = button.querySelector(".btn-text");
    button.disabled = true;
    buttonText.textContent = "Sending…";
    formStatus.className = "form-status";
    formStatus.textContent = "";

    try {
      const response = await fetch(contactForm.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || String(result.success) === "false") throw new Error(result.message || "Request failed");
      contactForm.reset();
      formStatus.classList.add("success");
      formStatus.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
    } catch (error) {
      formStatus.classList.add("error");
      formStatus.innerHTML = 'Sorry, something went wrong. Please email me directly at <a href="mailto:monosshi.cs@gmail.com">monosshi.cs@gmail.com</a>.';
    } finally {
      button.disabled = false;
      buttonText.textContent = "Send message";
    }
  });
}
