const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const flowerMenu = document.querySelector(".nav-dropdown");
const flowerMenuToggle = document.querySelector(".nav-dropdown-toggle");

flowerMenuToggle.addEventListener("click", () => {
  const isOpen = flowerMenuToggle.getAttribute("aria-expanded") === "true";
  flowerMenuToggle.setAttribute("aria-expanded", String(!isOpen));
  flowerMenu.classList.toggle("is-open", !isOpen);
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Mở menu" : "Đóng menu");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Mở menu");
    flowerMenu.classList.remove("is-open");
    flowerMenuToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("click", (event) => {
  if (!flowerMenu.contains(event.target)) {
    flowerMenu.classList.remove("is-open");
    flowerMenuToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    flowerMenu.classList.remove("is-open");
    flowerMenuToggle.setAttribute("aria-expanded", "false");
  }
});

const flowerCards = [...document.querySelectorAll(".gallery-item")];
document.querySelectorAll(".flower-type-section[data-flower]").forEach((section) => {
  const flower = section.dataset.flower;
  const sampleGrid = section.querySelector(".flower-sample-grid");
  const showMore = section.querySelector(".flower-show-more");
  const samples = flowerCards
    .filter((item) => (item.dataset.flowers || "").split(/\s+/).includes(flower))
    .sort((first, second) => Number(first.dataset.flowerOrder) - Number(second.dataset.flowerOrder));

  samples.forEach((item, index) => {
    sampleGrid.append(item);
    item.hidden = index >= 4;
  });

  if (showMore) {
    showMore.hidden = samples.length <= 4;
    showMore.addEventListener("click", () => {
      const expanded = showMore.getAttribute("aria-expanded") !== "true";
      samples.slice(4).forEach((item) => {
        item.hidden = !expanded;
      });
      showMore.setAttribute("aria-expanded", String(expanded));
      showMore.textContent = expanded ? "Thu gọn" : "Xem thêm";
    });
  }
});

const shopSearchForm = document.querySelector("#shop-search-form");
const shopSearch = document.querySelector("#shop-search");
const shopSort = document.querySelector("#shop-sort");
const shopResults = document.querySelector("#shop-results");
const shopGrids = [...document.querySelectorAll(".shop-product-grid")];
const shopEmptyState = document.querySelector("#shop-empty-state");

if (shopSearchForm && shopSearch && shopSort && shopResults && shopGrids.length && shopEmptyState) {
  const shopCards = [...document.querySelectorAll(".shop-product-card")];
  const updateShopResults = () => {
    const query = shopSearch.value.trim().toLocaleLowerCase("vi");
    let visibleCount = 0;

    shopCards.forEach((card) => {
      const searchableText = `${card.dataset.title} ${card.dataset.flowers} ${card.dataset.flowerName} ${card.textContent}`.toLocaleLowerCase("vi");
      card.hidden = !searchableText.includes(query);
      if (!card.hidden) visibleCount += 1;
    });

    shopResults.textContent = visibleCount
      ? `Hiển thị ${visibleCount} mẫu hoa`
      : "Không tìm thấy mẫu hoa phù hợp.";
    shopEmptyState.hidden = visibleCount > 0;
  };

  shopSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateShopResults();
  });
  shopSearch.addEventListener("input", updateShopResults);
  shopSort.addEventListener("change", () => {
    shopGrids.forEach((grid) => {
      const sortedCards = [...grid.querySelectorAll(".shop-product-card")].sort((first, second) => {
        if (shopSort.value === "name-asc") return first.dataset.title.localeCompare(second.dataset.title, "vi");
        if (shopSort.value === "name-desc") return second.dataset.title.localeCompare(first.dataset.title, "vi");
        return Number(first.dataset.flowerOrder) - Number(second.dataset.flowerOrder);
      });
      sortedCards.forEach((card) => grid.append(card));
    });
  });
}

const lightbox = document.querySelector(".lightbox");
const lightboxPhoto = document.querySelector(".lightbox-photo");
const lightboxTitle = document.querySelector(".lightbox-title");

if (lightbox && lightboxPhoto && lightboxTitle) {
  const maxPhotoZoom = 4;
  const activePointers = new Map();
  let photoZoom = 1;
  let photoPanX = 0;
  let photoPanY = 0;
  let pinchStart = null;
  let panStart = null;

  const updatePhotoTransform = () => {
    lightboxPhoto.style.transform = `translate3d(${photoPanX}px, ${photoPanY}px, 0) scale(${photoZoom})`;
    lightboxPhoto.classList.toggle("is-zoomed", photoZoom > 1);
    lightboxPhoto.classList.toggle("is-panning", Boolean(panStart));
  };

  const constrainPhotoPan = () => {
    if (photoZoom <= 1) {
      photoZoom = 1;
      photoPanX = 0;
      photoPanY = 0;
      return;
    }

    const maxPanX = lightboxPhoto.offsetWidth * (photoZoom - 1) / 2;
    const maxPanY = lightboxPhoto.offsetHeight * (photoZoom - 1) / 2;
    photoPanX = Math.max(-maxPanX, Math.min(maxPanX, photoPanX));
    photoPanY = Math.max(-maxPanY, Math.min(maxPanY, photoPanY));
  };

  const resetPhotoZoom = () => {
    activePointers.clear();
    photoZoom = 1;
    photoPanX = 0;
    photoPanY = 0;
    pinchStart = null;
    panStart = null;
    updatePhotoTransform();
  };

  const applyPhotoZoomAt = (scale, clientX, clientY) => {
    const rect = lightboxPhoto.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const imagePointX = (clientX - centerX) / photoZoom;
    const imagePointY = (clientY - centerY) / photoZoom;
    const baseCenterX = centerX - photoPanX;
    const baseCenterY = centerY - photoPanY;

    photoZoom = Math.max(1, Math.min(maxPhotoZoom, scale));
    photoPanX = clientX - baseCenterX - imagePointX * photoZoom;
    photoPanY = clientY - baseCenterY - imagePointY * photoZoom;
    constrainPhotoPan();
    updatePhotoTransform();
  };

  lightboxPhoto.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (activePointers.size === 2) {
      const points = [...activePointers.values()];
      const first = points[0];
      const second = points[1];
      const rect = lightboxPhoto.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const midpointX = (first.x + second.x) / 2;
      const midpointY = (first.y + second.y) / 2;

      pinchStart = {
        distance: Math.max(1, Math.hypot(second.x - first.x, second.y - first.y)),
        zoom: photoZoom,
        baseCenterX: centerX - photoPanX,
        baseCenterY: centerY - photoPanY,
        imagePointX: (midpointX - centerX) / photoZoom,
        imagePointY: (midpointY - centerY) / photoZoom
      };
      panStart = null;
    } else if (activePointers.size === 1 && photoZoom > 1) {
      panStart = { x: event.clientX, y: event.clientY, panX: photoPanX, panY: photoPanY };
    }

    updatePhotoTransform();
  });

  lightboxPhoto.addEventListener("pointermove", (event) => {
    if (!activePointers.has(event.pointerId)) return;
    event.preventDefault();
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (activePointers.size >= 2 && pinchStart) {
      const points = [...activePointers.values()];
      const first = points[0];
      const second = points[1];
      const midpointX = (first.x + second.x) / 2;
      const midpointY = (first.y + second.y) / 2;
      const distance = Math.hypot(second.x - first.x, second.y - first.y);
      photoZoom = Math.max(1, Math.min(maxPhotoZoom, pinchStart.zoom * distance / pinchStart.distance));
      photoPanX = midpointX - pinchStart.baseCenterX - pinchStart.imagePointX * photoZoom;
      photoPanY = midpointY - pinchStart.baseCenterY - pinchStart.imagePointY * photoZoom;
      constrainPhotoPan();
      updatePhotoTransform();
      return;
    }

    if (activePointers.size === 1 && panStart && photoZoom > 1) {
      photoPanX = panStart.panX + event.clientX - panStart.x;
      photoPanY = panStart.panY + event.clientY - panStart.y;
      constrainPhotoPan();
      updatePhotoTransform();
    }
  });

  const finishPhotoPointer = (event) => {
    activePointers.delete(event.pointerId);
    pinchStart = null;
    if (activePointers.size === 1 && photoZoom > 1) {
      const [pointer] = activePointers.values();
      panStart = { x: pointer.x, y: pointer.y, panX: photoPanX, panY: photoPanY };
    } else {
      panStart = null;
    }
    updatePhotoTransform();
  };

  lightboxPhoto.addEventListener("pointerup", finishPhotoPointer);
  lightboxPhoto.addEventListener("pointercancel", finishPhotoPointer);
  lightboxPhoto.addEventListener("wheel", (event) => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
    applyPhotoZoomAt(photoZoom * factor, event.clientX, event.clientY);
  }, { passive: false });

  document.addEventListener("click", (event) => {
    const trigger = event.target instanceof Element
      ? event.target.closest(".lightbox-trigger")
      : null;
    if (!trigger) return;

    event.preventDefault();
    const image = trigger instanceof HTMLImageElement ? trigger : trigger.querySelector("img");
    const source = trigger.dataset.lightboxSrc || trigger.href || (image && (image.currentSrc || image.src));
    if (!source) return;

    resetPhotoZoom();
    lightboxPhoto.src = source;
    lightboxPhoto.alt = image ? image.alt : "";
    lightboxTitle.textContent = trigger.dataset.lightboxTitle || lightboxPhoto.alt;
    lightbox.showModal();
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const trigger = event.target instanceof Element
      ? event.target.closest('.lightbox-trigger[role="button"]')
      : null;
    if (!trigger) return;
    event.preventDefault();
    trigger.click();
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.open) lightbox.close();
  });

  const lightboxClose = document.querySelector(".lightbox-close");
  if (lightboxClose) lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => {
    resetPhotoZoom();
    lightboxPhoto.removeAttribute("src");
    lightboxPhoto.alt = "";
    lightboxTitle.textContent = "";
  });
}

document.querySelector("#current-year").textContent = new Date().getFullYear();
