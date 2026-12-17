"use strict";

const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () =>
  setMenu(toggle.getAttribute("aria-expanded") !== "true"),
);
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
window
  .matchMedia("(min-width: 800px)")
  .addEventListener("change", (e) => e.matches && setMenu(false));

const links = [...document.querySelectorAll(".nav-link")];
const targets = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      links.forEach((link) => {
        if (link.getAttribute("href") === id)
          link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" },
);
targets.forEach((el) => spy.observe(el));

const form = document.querySelector(".newsletter-form");
const emailInput = document.getElementById("newsletter-email");
const message = document.getElementById("newsletter-msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const valid = emailInput.value.trim() !== "" && emailInput.checkValidity();
  message.dataset.state = valid ? "success" : "error";
  message.textContent = valid
    ? "Thank you for subscribing!"
    : "Please enter a valid email address.";
  if (valid) form.reset();
  else emailInput.focus();
});

document.getElementById("year").textContent = new Date().getFullYear();
