// Wait for whole page (images, etc.) to load
window.addEventListener("load", () => {
  const loadingScreen = document.querySelector(".loading-screen");
  if (loadingScreen) {
    loadingScreen.classList.add("hidden");
  }

  // Reveal cards with animation
  const cards = document.querySelectorAll(".achievement-card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("visible");
    }, 120 * index);
  });
});

// Filtering logic
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".achievement-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    // Set active button
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Show/hide cards
    cards.forEach((card) => {
      const category = card.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Lightbox logic
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeLightboxBtn = document.querySelector(".close-lightbox");
const previewImages = document.querySelectorAll(".preview-img");

previewImages.forEach((img) => {
  img.addEventListener("click", () => {
    const src = img.getAttribute("src");
    const caption = img.getAttribute("data-caption") || img.alt || "";
    if (lightbox && lightboxImg) {
      lightboxImg.src = src;
      lightboxCaption.textContent = caption;
      lightbox.classList.add("open");
    }
  });
});

if (closeLightboxBtn) {
  closeLightboxBtn.addEventListener("click", () => {
    lightbox.classList.remove("open");
  });
}

if (lightbox) {
  // Close when clicking backdrop
  const backdrop = lightbox.querySelector(".lightbox-backdrop");
  backdrop.addEventListener("click", () => {
    lightbox.classList.remove("open");
  });
}
