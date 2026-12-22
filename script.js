(function () {
  "use strict";

  // 1) فلترة نماذج التصاميم حسب نوع المساحة
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const designCards = Array.from(document.querySelectorAll(".design-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";

      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle("is-active", isActive);
        other.setAttribute("aria-pressed", String(isActive));
      });

      designCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.remove("is-entering");

        if (matches) {
          card.hidden = false;
          void card.offsetWidth;
          card.classList.add("is-entering");
        } else {
          card.hidden = true;
        }
      });
    });
  });

  // 2) نافذة معاينة التصميم بدقة كاملة مع التنقل بين البطاقات المرئية
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxType = document.getElementById("lightbox-type");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxPrice = document.getElementById("lightbox-price");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const closeTriggers = lightbox.querySelectorAll("[data-close-lightbox]");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let visibleCards = [];
  let currentIndex = 0;
  let lastFocusedElement = null;

  function renderSlide(index) {
    if (!visibleCards.length) return;
    currentIndex = (index + visibleCards.length) % visibleCards.length;
    const card = visibleCards[currentIndex];
    const img = card.querySelector("img");
    const type = card.querySelector(".card-type");
    const title = card.querySelector(".card-title");
    const desc = card.querySelector(".card-desc");
    const price = card.querySelector(".price-val");

    lightboxImg.src = img ? img.getAttribute("src") : "";
    lightboxImg.alt = img ? img.getAttribute("alt") : "";
    lightboxType.textContent = type ? type.textContent : "";
    lightboxTitle.textContent = title ? title.textContent : "";
    lightboxDesc.textContent = desc ? desc.textContent : "";
    lightboxPrice.textContent = price ? price.textContent : "";
    lightboxCounter.textContent = `${currentIndex + 1} / ${visibleCards.length}`;
  }

  function openLightbox(card) {
    lastFocusedElement = document.activeElement;
    visibleCards = designCards.filter((c) => !c.hidden);
    const idx = visibleCards.indexOf(card);
    renderSlide(idx >= 0 ? idx : 0);

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lightboxImg.src = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  designCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(card);
      }
    });
  });

  prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));

  closeTriggers.forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      renderSlide(currentIndex + 1);
    } else if (event.key === "ArrowRight") {
      renderSlide(currentIndex - 1);
    }
  });
})();
