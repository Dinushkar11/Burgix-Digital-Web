// ===== YOUR WHATSAPP NUMBER: country code first, digits only =====
const WHATSAPP = "94700000000";

// Anything with data-message opens WhatsApp with that text
document.querySelectorAll("[data-message]").forEach(item => {
  item.addEventListener("click", event => {
    event.preventDefault();
    const text = encodeURIComponent(item.dataset.message);
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
  });
});

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();

// On phones, hide the floating button while the banner or contact buttons are on screen
if ("IntersectionObserver" in window) {
  const floating = document.querySelector(".float");
  const onScreen = new Set();
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target));
    floating.classList.toggle("hide", onScreen.size > 0);
  });
  document.querySelectorAll(".hero-text, #contact, footer").forEach(el => watcher.observe(el));
}
