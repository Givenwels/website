const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");

const heroTitle = document.getElementById("heroTitle");
const heroRole = document.getElementById("heroRole");

let currentLang = "zh";

if (window.location.hash) {
  const target = document.querySelector(window.location.hash);
  if (target) {
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView();
    document.documentElement.style.scrollBehavior = "";
  }
}

themeToggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

langToggle.addEventListener("click", () => {
  const items = document.querySelectorAll("[data-zh][data-en]");

  if (currentLang === "zh") {
    heroTitle.innerHTML = `<span class="hero-hello">Hello</span>, I'm <span class="hero-name">Morgan</span>`;
    heroRole.textContent = "AI Industry Practitioner";

    items.forEach((el) => {
      el.textContent = el.dataset.en;
    });

    langToggle.textContent = "EN / 中文";
    currentLang = "en";
  } else {
    heroTitle.innerHTML = `<span class="hero-hello">你好</span>，我是 <span class="hero-name">Morgan</span>`;
    heroRole.textContent = "AI行业从业者";

    items.forEach((el) => {
      el.textContent = el.dataset.zh;
    });

    langToggle.textContent = "中文 / EN";
    currentLang = "zh";
  }
});

// ===== 滚动渐入动画（Intersection Observer） =====
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealElements.forEach((el) => observer.observe(el));

// ===== 导航栏滚动收缩效果 =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== 作品集标签切换 =====
const tabButtons = document.querySelectorAll(".portfolio-tab");
let isTabSwitching = false;

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (isTabSwitching || btn.classList.contains("active")) return;
    isTabSwitching = true;

    const target = btn.dataset.tab;

    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const activePanel = document.querySelector(".portfolio-panel.active");
    if (activePanel) {
      activePanel.classList.remove("active");
    }

    setTimeout(() => {
      const targetPanel = document.querySelector(`.portfolio-panel[data-panel="${target}"]`);
      if (targetPanel) {
        document.querySelector(".portfolio-panels").style.minHeight = targetPanel.offsetHeight + "px";
        targetPanel.classList.add("active");
        const reveals = targetPanel.querySelectorAll(".reveal");
        reveals.forEach((el) => {
          el.classList.remove("visible");
          void el.offsetWidth;
          el.classList.add("visible");
        });
      }
      isTabSwitching = false;
    }, 180);
  });
});