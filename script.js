const images = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80",
];

const slideImages = document.querySelectorAll(".swiper-slide img");
slideImages.forEach((img, idx) => {
  img.src = images[idx];
});

const prevThumb = document.querySelector(".thumb--prev img");
const nextThumb = document.querySelector(".thumb--next img");
const prevButton = document.querySelector(".thumb--prev");
const nextButton = document.querySelector(".thumb--next");

const swiper = new Swiper(".main-swiper", {
  loop: true,
  speed: 600,
  centeredSlides: true,
});

const updateThumbs = () => {
  const total = images.length;
  const active = swiper.realIndex;
  const prevIndex = (active - 1 + total) % total;
  const nextIndex = (active + 1) % total;

  prevThumb.src = images[prevIndex];
  nextThumb.src = images[nextIndex];

  prevButton.dataset.index = String(prevIndex);
  nextButton.dataset.index = String(nextIndex);
};

const slideToIndex = (event) => {
  const target = event.currentTarget;
  const index = Number(target.dataset.index);
  if (!Number.isNaN(index)) {
    swiper.slideToLoop(index);
  }
};

[prevButton, nextButton].forEach((button) => {
  button.addEventListener("mouseenter", slideToIndex);
  button.addEventListener("click", slideToIndex);
});

swiper.on("slideChange", updateThumbs);
updateThumbs();
