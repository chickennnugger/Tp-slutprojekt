const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalText = document.getElementById("modalText");

let currentIndex = 0;

function openModal(index) {
  currentIndex = index;
  modal.style.display = "block";
  showContent();
}

function showContent() {
  const img = cards[currentIndex].querySelector("img");
  const text = cards[currentIndex].querySelector("p");

  modalImg.src = img.src;
  modalText.textContent = text.textContent;
}

// Close when clicking outside image
modal.addEventListener("click", () => {
  modal.style.display = "none";
});

// OPTIONAL: arrow key navigation
document.addEventListener("keydown", (e) => {
  if (modal.style.display === "block") {
    if (e.key === "Escape") modal.style.display = "none";

    if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % cards.length;
      showContent();
    }

    if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      showContent();
    }
  }
});
function goBack() {
  window.history.back();
}
