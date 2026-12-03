// Ganti USERNAME dengan nama akun Instagram toko (tanpa tanda @).
const INSTAGRAM_USERNAME = "USERNAME";

document.querySelectorAll("[data-instagram-link]").forEach((link) => {
  link.href = `https://instagram.com/${INSTAGRAM_USERNAME}`;
});

document.querySelectorAll("[data-brand-logo]").forEach((logo) => {
  const showPngLogo = () => {
    if (logo.naturalWidth > 0) {
      logo.closest(".brand")?.classList.add("has-png-logo");
    }
  };

  logo.addEventListener("load", showPngLogo);
  showPngLogo();
});

const year = document.querySelector("[data-year]");
if (year) {
  year.textContent = new Date().getFullYear();
}
