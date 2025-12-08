
/* ------------------ GLOBAL UTILITY HELPERS ------------------ */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const on = (el, ev, fn) => el?.addEventListener(ev, fn);

/* ------------------ 1. LIVE DATE & TIME ------------------ */
function showDateTime() {
  const now = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  $("#current-date").textContent = now.toLocaleDateString("en-MY", options);
  $("#current-time").textContent = now.toLocaleTimeString();
}
showDateTime();
setInterval(showDateTime, 1000);

/* ------------------ 2. BACKGROUND MUSIC TOGGLE ------------------ */
function toggleAudio() {
  const audio = $("#bgMusic");
  if (!audio) return;
  audio.paused ? audio.play() : audio.pause();
}

/* ------------------ 3. DYNAMIC GRADIENT SPEED CONTROL ------------------ */
let gradientSpeed = 15;
const bodyEl = document.body;
function setGradientSpeed(seconds) {
  bodyEl.style.animationDuration = `${seconds}s`;
}
setGradientSpeed(gradientSpeed);

window.addEventListener("keydown", e => {
  if (e.key === "+") setGradientSpeed(Math.max(5, gradientSpeed -= 2));
  if (e.key === "-") setGradientSpeed(Math.min(40, gradientSpeed += 2));
});

/* ------------------ 4. SCROLL PROGRESS BAR ------------------ */
const progressBar = document.createElement("div");
progressBar.id = "scroll-progress";
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 4px;
  background: linear-gradient(90deg, #a06a3b, #f8d49d);
  z-index: 2000; width: 0%; transition: width 0.25s ease-out;
`;
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = scrolled + "%";
});

/* ------------------ 5. BACK-TO-TOP BUTTON ------------------ */
const topBtn = document.createElement("button");
topBtn.id = "backTop";
topBtn.innerHTML = "↑";
topBtn.style.cssText = `
  position: fixed; bottom: 25px; right: 25px;
  width: 45px; height: 45px; border: none;
  border-radius: 50%; background-color: rgba(255,228,181,0.85);
  backdrop-filter: blur(5px); box-shadow: 0 4px 10px rgba(0,0,0,0.3);
  font-size: 20px; cursor: pointer; display: none;
  transition: opacity 0.3s ease, transform 0.3s ease;
  z-index: 999;
`;
document.body.appendChild(topBtn);

on(topBtn, "click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

window.addEventListener("scroll", () => {
  const visible = window.scrollY > 400;
  topBtn.style.display = visible ? "block" : "none";
  topBtn.style.opacity = visible ? "1" : "0";
});

/* Pulse animation */
setInterval(() => {
  if (topBtn.style.display === "block") {
    topBtn.animate([{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }],
      { duration: 1500, iterations: 1, easing: "ease-in-out" });
  }
}, 2500);

/* ------------------ 6. SCROLL ANIMATIONS ------------------ */
document.addEventListener("DOMContentLoaded", () => {
  const revealElements = $$(`
    #about-me-navi, #experience-navi, #education-navi,
    #family-navi, #gallery-navi, .home-container,
    .experience-preview, .education-card,
    .family-member, .gallery-item, .gallery-video
  `);

  const directions = ["fade-up", "fade-left", "fade-right", "zoom-in"];

  revealElements.forEach(el => {
    const dir = directions[Math.floor(Math.random() * directions.length)];
    el.dataset.anim = dir;
    el.style.opacity = 0;
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const dir = entry.target.dataset.anim;
        entry.target.style.animation = `${dir} 0.8s ease forwards ${i * 0.1}s`;
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => observer.observe(el));
});

/* --- Animation Keyframes injected dynamically --- */
const styleSheet = document.createElement("style");
styleSheet.textContent = `
@keyframes fade-up { from{opacity:0;transform:translateY(40px);} to{opacity:1;transform:translateY(0);} }
@keyframes fade-left { from{opacity:0;transform:translateX(-40px);} to{opacity:1;transform:translateX(0);} }
@keyframes fade-right { from{opacity:0;transform:translateX(40px);} to{opacity:1;transform:translateX(0);} }
@keyframes zoom-in { from{opacity:0;transform:scale(0.9);} to{opacity:1;transform:scale(1);} }
`;
document.head.appendChild(styleSheet);

/* ------------------ 7. SMOOTH NAV SCROLL ------------------ */
$$(".mid-header a[href^='#']").forEach(link => {
  on(link, "click", e => {
    e.preventDefault();
    const target = $(link.getAttribute("href"));
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* ------------------ 8. GALLERY LIGHTBOX ------------------ */
const lightbox = document.createElement("div");
lightbox.id = "lightbox";
lightbox.style.cssText = `
  position: fixed; top:0; left:0; width:100%; height:100%;
  background: rgba(0,0,0,0.8); display:none; justify-content:center;
  align-items:center; z-index:3000;
`;
const imgEl = document.createElement("img");
imgEl.style.maxWidth = "90%";
imgEl.style.maxHeight = "90%";
lightbox.appendChild(imgEl);
document.body.appendChild(lightbox);

$$(".gallery-item img").forEach(img => {
  on(img, "click", () => {
    imgEl.src = img.src;
    lightbox.style.display = "flex";
  });
});
on(lightbox, "click", () => (lightbox.style.display = "none"));

/* ------------------ 9. TOOLTIP SYSTEM ------------------ */
const tooltip = document.createElement("div");
tooltip.id = "tooltip";
tooltip.style.cssText = `
  position: fixed; padding:6px 10px; background:#222; color:#fff;
  border-radius:6px; font-size:13px; pointer-events:none; display:none;
  z-index:4000; white-space:nowrap;
`;
document.body.appendChild(tooltip);

function attachTooltip(selector, text) {
  $$(selector).forEach(el => {
    on(el, "mouseenter", e => {
      tooltip.textContent = text;
      tooltip.style.display = "block";
    });
    on(el, "mousemove", e => {
      tooltip.style.top = e.clientY + 15 + "px";
      tooltip.style.left = e.clientX + 15 + "px";
    });
    on(el, "mouseleave", () => (tooltip.style.display = "none"));
  });
}

attachTooltip(".audio-btn", "Play or pause background music");
attachTooltip(".facebook-button", "View my Facebook");
attachTooltip(".instagram-button", "View my Instagram");
attachTooltip(".x-button", "View my X (Twitter)");

/* ------------------ 11. PARTICLE SPARKLES ------------------ */
const particleCanvas = document.createElement("canvas");
particleCanvas.id = "particles";
particleCanvas.width = innerWidth;
particleCanvas.height = innerHeight;
particleCanvas.style.cssText = `
  position: fixed; top:0; left:0; z-index:0; pointer-events:none;
`;
document.body.appendChild(particleCanvas);
const pctx = particleCanvas.getContext("2d");
const particles = Array.from({ length: 50 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: Math.random() * 2 + 1,
  dx: (Math.random() - 0.5) * 0.5,
  dy: (Math.random() - 0.5) * 0.5
}));

function drawParticles() {
  pctx.clearRect(0, 0, innerWidth, innerHeight);
  particles.forEach(p => {
    pctx.beginPath();
    pctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pctx.fillStyle = "rgba(255,255,255,0.5)";
    pctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > innerWidth) p.dx *= -1;
    if (p.y < 0 || p.y > innerHeight) p.dy *= -1;
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ------------------ 12. PARALLAX TILT EFFECT ------------------ */
$$(".education-card, .experience-preview, .family-member").forEach(card => {
  on(card, "mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const tiltX = (y / rect.height) * 8;
    const tiltY = -(x / rect.width) * 8;
    card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
  });
  on(card, "mouseleave", () => (card.style.transform = "rotateX(0) rotateY(0) scale(1)"));
});

/* ------------------ 14. KONAMI CODE EASTER EGG ------------------ */
let sequence = [];
const code = "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a";
on(window, "keydown", e => {
  sequence.push(e.key);
  if (sequence.join(",").includes(code)) {
    sequence = [];
    discoMode();
  }
});

function discoMode() {
  alert("✨ Disco Mode Activated! ✨");
  let hue = 0;
  const disco = setInterval(() => {
    hue = (hue + 10) % 360;
    bodyEl.style.filter = `hue-rotate(${hue}deg)`;
  }, 100);
  setTimeout(() => {
    clearInterval(disco);
    bodyEl.style.filter = "";
  }, 8000);
}

/* ------------------ 15. LAZY LOAD MEDIA ------------------ */
$$("img, video").forEach(media => {
  media.loading = "lazy";
});

