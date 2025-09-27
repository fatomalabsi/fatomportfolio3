
 // 🔹 كود الاهتمامات
const buttons = document.querySelectorAll(".interests button");
const description = document.getElementById("interest-description");

const texts = {
  programming: "Programming allows me to solve problems creatively and bring ideas to life through code...",
  photography: "Photography is a way to capture unique perspectives and moments...",
  reading: "Reading inspires me and expands my knowledge...",
  travel: "Traveling gives me the chance to discover new cultures...",
  calligraphy: "Calligraphy connects me to art and tradition..."
};

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const interest = button.getAttribute("data-interest");
    description.textContent = texts[interest];
  });
});


// 🔹 كود الوضع الليلي
const toggleBtn = document.getElementById("toggleMode");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "☀️";
  } else {
    toggleBtn.textContent = "🌙";
  }
});
const topBtn = document.getElementById("topButton");

// يظهر الزر عند التمرير أكثر من 300px
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

// عند الضغط، يرجع الصفحة للأعلى بشكل سلس
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
