// Put your WhatsApp number here with country code, digits only (example format: 91XXXXXXXXXX)
const WHATSAPP_NUMBER = "";

// Mobile menu: the "js" class lets CSS collapse the menu
document.documentElement.classList.add("js");
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

// Enquiry form: opens WhatsApp with the message filled in
const form = document.getElementById("enquiry");
const statusText = document.getElementById("status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.elements.name.value.trim();
  const business = form.elements.business.value.trim();
  const message = form.elements.message.value.trim();

  if (!name || !business || !message) {
    statusText.textContent = "Please fill in all three fields.";
    return;
  }
  if (!WHATSAPP_NUMBER) {
    statusText.textContent = "This form isn’t connected yet, so nothing was sent.";
    return;
  }
  const text = `Hi Sahil, I'm ${name} (${business}). ${message}`;
  statusText.textContent = "Opening WhatsApp. Press send there to finish.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});