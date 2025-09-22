const buttonRight = document.querySelector(".btn__right ");
const buttonLeft = document.querySelector(".btn__left");

const carousel = document.querySelector(".carousel");
const counterBlock = document.querySelector(".counter");
const pageWidth = carousel.offsetWidth + 20;
const totalPages = 7;

let currentPage = 0;

function scrollCarousel(direction) {
  currentPage = Math.min(Math.max(currentPage + direction, 0), totalPages - 1);

  carousel.scrollTo({
    left: pageWidth * currentPage,
    behavior: "smooth",
  });
  counterBlock.textContent = currentPage;

  if (currentPage === 6) {
    buttonRight.classList.remove("bg-[#313131]", "hover:bg-[#FBCE51]");
    buttonRight.classList.add("bg-[#D6D6D6]");
  } else {
    buttonRight.classList.add("bg-[#313131]", "hover:bg-[#FBCE51]");
    buttonRight.classList.remove("bg-[#D6D6D6]");
  }
  if (currentPage === 0) {
    buttonLeft.classList.remove("bg-[#313131]", "hover:bg-[#FBCE51]");
    buttonLeft.classList.add("bg-[#D6D6D6]");
  } else {
    buttonLeft.classList.add("bg-[#313131]", "hover:bg-[#FBCE51]");
    buttonLeft.classList.remove("bg-[#D6D6D6]");
  }
}
