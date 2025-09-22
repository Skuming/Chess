const header = document.querySelector("header");

window.addEventListener("scroll", function () {
  const scroll = window.scrollY;
  if (scroll > 50) {
    header.classList.remove("h-16");
    header.classList.add("bg-[#fff]", "h-14", "shadow-sm");
  } else {
    header.classList.add("h-16");
    header.classList.remove("bg-[#fff]", "h-14", "shadow-sm");
  }
});
