// Auto year
document.getElementById("year").innerHTML =
  "© " + new Date().getFullYear() + " Classic Kitchen";

// Animation
function orderZomato() {
  window.open("https://www.zomato.com", "_blank");
}
const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  faders.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
});