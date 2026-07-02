// script.js

document.addEventListener("DOMContentLoaded", function() {
  // ======= البحث المباشر عن الأفلام =======
  const searchInput = document.querySelector("nav input[type='text']");
  const movieCards = document.querySelectorAll(".movie-card");

  if (!searchInput) {
    console.warn("[Ahmed-Flix] Search input not found — search feature is disabled on this page.");
  }

  if (movieCards.length === 0) {
    console.warn("[Ahmed-Flix] No movie cards found on this page.");
  }

  if (searchInput && movieCards.length > 0) {
    searchInput.addEventListener("input", function() {
      const query = this.value.toLowerCase();

      movieCards.forEach(card => {
        const titleEl = card.querySelector(".overlay h3");
        const descEl = card.querySelector(".overlay p");

        if (!titleEl || !descEl) {
          console.error("[Ahmed-Flix] Movie card is missing expected .overlay h3 or .overlay p element:", card);
          return;
        }

        const title = titleEl.textContent.toLowerCase();
        const desc = descEl.textContent.toLowerCase();

        if (title.includes(query) || desc.includes(query)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // ======= تأثير overlay عند المرور (اختياري إذا لم يكن CSS يكفي) =======
  movieCards.forEach(card => {
    const overlay = card.querySelector(".overlay");

    if (!overlay) {
      console.error("[Ahmed-Flix] Movie card is missing .overlay element:", card);
      return;
    }

    card.addEventListener("mouseenter", () => {
      overlay.style.background = "rgba(0,0,0,0.75)";
    });
    card.addEventListener("mouseleave", () => {
      overlay.style.background = "rgba(0,0,0,0.6)";
    });
  });
});
