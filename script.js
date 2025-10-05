const bunny = document.getElementById("bunny");
const heartIntro = document.getElementById("heartIntro");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

// Sau khi thỏ chạy xong thì hiện trái tim
setTimeout(() => {
  heartIntro.classList.add("show");
}, 4000);

// Khi nhấn vào trái tim
heartIntro.addEventListener("click", () => {
  intro.style.transition = "opacity 1s ease";
  intro.style.opacity = 0;

  setTimeout(() => {
    intro.classList.add("hidden");
    mainContent.classList.remove("hidden");
  }, 1000);
});
