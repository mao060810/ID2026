// ===== mobile menu =====
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    nav.classList.toggle("open");
  });
}

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    if (nav) nav.classList.remove("open");
  });
});

// ===== works filter =====
const filterButtons = document.querySelectorAll(".filter-button");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach(button => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();

    filterButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    workCards.forEach(card => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// ==================================================
// 絵文字が降ってくる仕掛け
// 画面のどこをクリック/タップしても発動
// ==================================================

const emojis = [
  "🩵", "💭", "🍊", "🍋", "🍎", "⭐️",
  "☁️", "🎀", "🍒", "🍰", "💕", "🌈"
];

const MIN_COUNT = 8;
const MAX_COUNT = 14;
const MIN_FALL = 250;
const MAX_FALL = 550;
const MIN_DURATION = 1.5;
const MAX_DURATION = 3.0;

function dropEmojis(x, y) {
  const count =
    Math.floor(Math.random() * (MAX_COUNT - MIN_COUNT + 1)) + MIN_COUNT;

  for (let i = 0; i < count; i++) {
    // 少しだけ時間をずらして出す
    setTimeout(() => {
      const emoji = document.createElement("div");
      emoji.className = "falling-emoji";

      emoji.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

      // 画面外に出ないよう、タップ位置をそのまま基準にする
      emoji.style.left = `${x}px`;
      emoji.style.top = `${y}px`;

      const moveX = Math.random() * 160 - 80;
      const fallDistance =
        Math.random() * (MAX_FALL - MIN_FALL) + MIN_FALL;
      const duration =
        Math.random() * (MAX_DURATION - MIN_DURATION) + MIN_DURATION;
      const rotate = Math.random() * 360 - 180;
      const size = Math.random() * 16 + 26;

      emoji.style.setProperty("--move-x", `${moveX}px`);
      emoji.style.setProperty("--fall-distance", `${fallDistance}px`);
      emoji.style.setProperty("--rotate", `${rotate}deg`);
      emoji.style.fontSize = `${size}px`;
      emoji.style.animationDuration = `${duration}s`;
      emoji.style.animationDelay = `${Math.random() * 0.08}s`;

      document.body.appendChild(emoji);

      // 念のため、アニメーションが発火しなくても削除する
      setTimeout(() => {
        if (emoji.parentNode) emoji.remove();
      }, (duration + 0.5) * 1000);
    }, i * 35);
  }
}

// PCのクリック
document.addEventListener("click", (event) => {
  // ナビゲーションやボタンを押した場合は発動させない
  if (event.target.closest("a, button")) return;

  dropEmojis(event.clientX, event.clientY);
});

// スマホ・タブレットのタップ
document.addEventListener(
  "touchend",
  (event) => {
    if (event.target.closest("a, button")) return;

    const touch = event.changedTouches[0];
    if (!touch) return;

    dropEmojis(touch.clientX, touch.clientY);
  },
  { passive: true }
);


