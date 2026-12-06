// Paste links here once. Every button updates automatically. Empty falls back to Instagram.
const LINKS = {
  blueprint: "https://tally.so/r/0Vxr2P",   // free Rise & Glow Blueprint / Embodiment plan (Tally)
  reiki: "https://tally.so/r/o9EZ5x",       // Distance Womb Reiki + Oracle Reading intake (Tally)
  waitlist: "",                              // Get Embodied waitlist (Tally, add when published)
};
const FALLBACK = "https://www.instagram.com/iamtiffanis";
document.querySelectorAll("[data-link]").forEach(function (el) {
  const url = LINKS[el.getAttribute("data-link")] || FALLBACK;
  el.setAttribute("href", url); el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener");
});
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
