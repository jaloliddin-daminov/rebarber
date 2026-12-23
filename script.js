const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const header = document.querySelector(".header");

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const galleryModal = document.querySelector(".gallery-modal");
const modalFrame = galleryModal.querySelector(".modal-frame iframe");
const galleryItems = [...document.querySelectorAll(".gallery-item[data-instagram]")];
let currentGalleryIndex = 0;

function openGalleryModal(index) {
  currentGalleryIndex = index;
  modalFrame.src = galleryItems[index].dataset.instagram;
  galleryModal.classList.add("open");
  galleryModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  galleryModal.querySelector(".modal-close").focus();
}

function closeGalleryModal() {
  galleryModal.classList.remove("open");
  galleryModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  modalFrame.src = "";
  galleryItems[currentGalleryIndex].focus();
}

function moveGalleryModal(direction) {
  currentGalleryIndex = (currentGalleryIndex + direction + galleryItems.length) % galleryItems.length;
  modalFrame.src = galleryItems[currentGalleryIndex].dataset.instagram;
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => openGalleryModal(index));
});

galleryModal.querySelector(".modal-close").addEventListener("click", closeGalleryModal);
galleryModal.querySelector(".modal-prev").addEventListener("click", () => moveGalleryModal(-1));
galleryModal.querySelector(".modal-next").addEventListener("click", () => moveGalleryModal(1));

galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) closeGalleryModal();
});

document.addEventListener("keydown", (event) => {
  if (!galleryModal.classList.contains("open")) return;
  if (event.key === "Escape") closeGalleryModal();
  if (event.key === "ArrowLeft") moveGalleryModal(-1);
  if (event.key === "ArrowRight") moveGalleryModal(1);
});

const sections = [...document.querySelectorAll("main section[id], header[id]")];
const navItems = [...document.querySelectorAll(".nav-links a")];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (!visible) return;

    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));
