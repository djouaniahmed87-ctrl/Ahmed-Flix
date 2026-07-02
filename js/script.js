// script.js - page-specific initialization

document.addEventListener("DOMContentLoaded", function() {
  var searchInput = document.getElementById("search-input");
  var movieCards = document.querySelectorAll(".movie-card, .movie-detail");

  if (searchInput && movieCards.length) {
    searchInput.addEventListener("input", function() {
      var query = this.value.toLowerCase();
      movieCards.forEach(function(card) {
        var titleEl = card.querySelector(".overlay h3");
        var descEl = card.querySelector(".overlay p");
        var title = titleEl ? titleEl.textContent.toLowerCase() : "";
        var desc = descEl ? descEl.textContent.toLowerCase() : "";
        card.style.display = (title.includes(query) || desc.includes(query)) ? "" : "none";
      });
    });
  }

  var cards = document.querySelectorAll(".movie-card");
  cards.forEach(function(card) {
    var overlay = card.querySelector(".overlay");
    if (!overlay) return;
    card.addEventListener("mouseenter", function() {
      overlay.style.background = "rgba(0,0,0,0.75)";
    });
    card.addEventListener("mouseleave", function() {
      overlay.style.background = "rgba(0,0,0,0.6)";
    });
  });
});
