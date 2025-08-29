// AOS Init
AOS.init({ duration: 1000, once: true });

// Hamburger toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Dark mode toggle
const darkToggle = document.getElementById("darkToggle");
let isDark = localStorage.getItem("theme") === "dark";

function applyTheme() {
  document.body.classList.toggle("dark-mode", isDark);
  darkToggle.innerHTML = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}
applyTheme();

darkToggle.addEventListener("click", () => {
  isDark = !isDark;
  localStorage.setItem("theme", isDark ? "dark" : "light");
  applyTheme();
});

// Category filter
const filterBtns = document.querySelectorAll(".filter-btn");
const articles = document.querySelectorAll(".art");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const category = btn.dataset.category;

    articles.forEach(article => {
      if (category === "all" || article.dataset.category === category) {
        article.style.display = "block";
      } else {
        article.style.display = "none";
      }
    });
  });
});

// Search filter (by title text)
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("keyup", () => {
  const query = searchInput.value.toLowerCase();
  articles.forEach(article => {
    const title = article.querySelector("h3").textContent.toLowerCase();
    article.style.display = title.includes(query) ? "block" : "none";
  });
});
