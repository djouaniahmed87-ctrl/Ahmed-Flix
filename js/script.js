// script.js

/**
 * Check whether a movie card matches a search query.
 * Returns true if the card's title or description contains the query.
 */
function matchesSearch(title, description, query) {
  const q = query.toLowerCase();
  return title.toLowerCase().includes(q) || description.toLowerCase().includes(q);
}

/**
 * Filter movie cards based on a search query.
 * Shows cards whose title or description matches; hides the rest.
 */
function filterMovieCards(movieCards, query) {
  movieCards.forEach(function (card) {
    var titleEl = card.querySelector(".movie-overlay h3");
    var descEl = card.querySelector(".movie-overlay p");
    if (!titleEl || !descEl) return;
    var title = titleEl.textContent;
    var desc = descEl.textContent;
    if (matchesSearch(title, desc, query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

/**
 * Apply overlay hover effect to a card.
 * Sets the overlay background on mouseenter/mouseleave.
 */
function applyOverlayHover(card) {
  var overlay = card.querySelector(".movie-overlay");
  if (!overlay) return;
  card.addEventListener("mouseenter", function () {
    overlay.style.background = "rgba(0,0,0,0.75)";
  });
  card.addEventListener("mouseleave", function () {
    overlay.style.background = "rgba(0,0,0,0.6)";
  });
}

// Initialise on DOM ready
document.addEventListener("DOMContentLoaded", function () {
  var searchInput = document.querySelector("nav.top-nav input[type='text']");
  var movieCards = document.querySelectorAll(".movie-card");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      filterMovieCards(movieCards, this.value);
    });
  }

  movieCards.forEach(function (card) {
    applyOverlayHover(card);
  });
});

// Export for testing (Node/CommonJS)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { matchesSearch, filterMovieCards, applyOverlayHover };
}
