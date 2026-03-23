function toggleScroll() {

  let icon = document.getElementById("scrollIcon");

  if (window.scrollY === 0) {

    // Top se bottom
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });

    icon.classList.remove("fa-arrow-down");
    icon.classList.add("fa-arrow-up");

  } else {

    // Bottom se top
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    icon.classList.remove("fa-arrow-up");
    icon.classList.add("fa-arrow-down");

  }
}



const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});


   const searchIcon = document.querySelector(".mobile-search");
  const searchBox = document.querySelector(".search-box");

  searchIcon.addEventListener("click", () => {
    searchBox.style.display =
      searchBox.style.display === "block" ? "none" : "block";
  });

