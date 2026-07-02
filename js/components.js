// components.js - shared UI components rendered on every page

function renderHeader() {
  var header = document.getElementById("site-header");
  if (!header) return;
  header.innerHTML =
    '<img src="movies-2025-logo (2).png" alt="شعار الموقع">' +
    '<div class="site-name">Ahmed Flex</div>';
}

function renderNav() {
  var nav = document.getElementById("site-nav");
  if (!nav) return;
  nav.innerHTML =
    '<div class="nav-links">' +
      '<a href="index.html">الرئيسية</a>' +
      '<a href="movies.html">الأفلام</a>' +
      '<a href="series.html">المسلسلات</a>' +
      '<a href="about.html">About</a>' +
    '</div>' +
    '<div class="search-bar">' +
      '<input type="text" id="search-input" placeholder="ابحث...">' +
      '<button id="search-btn">بحث</button>' +
    '</div>';
}

function renderFooter() {
  var footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.innerHTML = "جميع الحقوق محفوظة © 2025 Ahmed Djouani";
}

function renderMovieCard(movie) {
  return (
    '<div class="movie-card">' +
      '<img src="' + movie.image + '" alt="' + movie.alt + '">' +
      '<div class="overlay">' +
        '<h3>' + movie.title + '</h3>' +
        '<p>' + movie.description + '</p>' +
        '<a href="' + movie.link + '" class="btn">مشاهدة الفيلم</a>' +
      '</div>' +
    '</div>'
  );
}

function renderMovieDetail(movie) {
  return (
    '<div class="movie-detail">' +
      '<div class="movie-image">' +
        '<img src="' + movie.image + '" alt="' + movie.alt + '">' +
        '<div class="overlay">' +
          '<h3>' + movie.title + '</h3>' +
          '<p>' + movie.description + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="movie-trailer">' +
        '<iframe height="315" src="' + movie.trailer + '" allowfullscreen></iframe>' +
        '<div class="movie-actions">' +
          '<a href="' + movie.watchLink + '" class="btn">مشاهدة الفيلم</a>' +
          '<a href="' + movie.watchLink + '" class="btn btn-secondary">تحميل الفيلم</a>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function initComponents() {
  renderHeader();
  renderNav();
  renderFooter();
}

document.addEventListener("DOMContentLoaded", initComponents);
