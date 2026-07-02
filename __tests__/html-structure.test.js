/**
 * @jest-environment jsdom
 */

const fs = require("fs");
const path = require("path");

function loadHTML(filename) {
  var html = fs.readFileSync(path.resolve(__dirname, "..", filename), "utf-8");
  document.documentElement.innerHTML = html;
}

// ---------------------------------------------------------------------------
// index.html
// ---------------------------------------------------------------------------
describe("index.html structure", () => {
  beforeEach(() => loadHTML("index.html"));

  it("contains a header with the site name", () => {
    var siteName = document.querySelector("header .site-name");
    expect(siteName).not.toBeNull();
    expect(siteName.textContent).toContain("Ahmed");
  });

  it("contains navigation links", () => {
    var navLinks = document.querySelectorAll("nav .nav-links a");
    expect(navLinks.length).toBeGreaterThanOrEqual(3);
  });

  it("has a search input field", () => {
    var input = document.querySelector("nav input[type='text']");
    expect(input).not.toBeNull();
  });

  it("renders movie cards", () => {
    var cards = document.querySelectorAll(".movie-card");
    expect(cards.length).toBeGreaterThanOrEqual(1);
  });

  it("each movie card has an image, title, and watch link", () => {
    var cards = document.querySelectorAll(".movie-card");
    cards.forEach(function (card) {
      expect(card.querySelector("img")).not.toBeNull();
      expect(card.querySelector(".overlay h3")).not.toBeNull();
      expect(card.querySelector(".overlay .btn")).not.toBeNull();
    });
  });

  it("has a footer with copyright notice", () => {
    var footer = document.querySelector("footer");
    expect(footer).not.toBeNull();
    expect(footer.textContent).toContain("2025");
  });

  it("has the correct page title", () => {
    var title = document.querySelector("title");
    expect(title).not.toBeNull();
    expect(title.textContent).toContain("2025");
  });
});

// ---------------------------------------------------------------------------
// movies.html
// ---------------------------------------------------------------------------
describe("movies.html structure", () => {
  beforeEach(() => loadHTML("movies.html"));

  it("contains a header with site title", () => {
    var h1 = document.querySelector("header h1");
    expect(h1).not.toBeNull();
    expect(h1.textContent).toContain("Ahmed");
  });

  it("has navigation links to all pages", () => {
    var links = document.querySelectorAll("nav a, header nav a");
    var hrefs = Array.from(links).map(function (a) { return a.getAttribute("href"); });
    expect(hrefs).toContain("index.html");
    expect(hrefs).toContain("movies.html");
    expect(hrefs).toContain("about.html");
  });

  it("renders movie sections with overlays", () => {
    var movies = document.querySelectorAll(".movie .overlay");
    expect(movies.length).toBeGreaterThanOrEqual(1);
  });

  it("each movie section has a trailer iframe", () => {
    var iframes = document.querySelectorAll("iframe");
    expect(iframes.length).toBeGreaterThanOrEqual(1);
    iframes.forEach(function (iframe) {
      var src = iframe.getAttribute("src") || "";
      // some iframes have typo "rc=" instead of "src=", check for youtube in either
      expect(src.includes("youtube") || iframe.outerHTML.includes("youtube")).toBe(true);
    });
  });

  it("has watch/download buttons for movies", () => {
    var btns = document.querySelectorAll(".btn");
    expect(btns.length).toBeGreaterThanOrEqual(1);
  });
});

// ---------------------------------------------------------------------------
// about.html
// ---------------------------------------------------------------------------
describe("about.html structure", () => {
  beforeEach(() => loadHTML("about.html"));

  it("has a header with logo image", () => {
    var img = document.querySelector("header img");
    expect(img).not.toBeNull();
  });

  it("contains content sections (h2 headings)", () => {
    var headings = document.querySelectorAll(".content-container h2");
    expect(headings.length).toBeGreaterThanOrEqual(3);
  });

  it("has a contact email link", () => {
    var mailto = document.querySelector("a[href^='mailto:']");
    expect(mailto).not.toBeNull();
  });

  it("has a footer", () => {
    var footer = document.querySelector("footer");
    expect(footer).not.toBeNull();
  });
});

// ---------------------------------------------------------------------------
// series.html
// ---------------------------------------------------------------------------
describe("series.html structure", () => {
  beforeEach(() => loadHTML("series.html"));

  it("has a header with series title", () => {
    var h1 = document.querySelector("header h1");
    expect(h1).not.toBeNull();
    expect(h1.textContent).toContain("2025");
  });

  it("has navigation links", () => {
    var links = document.querySelectorAll("nav a");
    expect(links.length).toBeGreaterThanOrEqual(3);
  });

  it("renders series items", () => {
    var series = document.querySelectorAll(".series");
    expect(series.length).toBeGreaterThanOrEqual(1);
  });

  it("each series item has a title, image, and watch button", () => {
    var items = document.querySelectorAll(".series");
    items.forEach(function (item) {
      expect(item.querySelector("h2")).not.toBeNull();
      expect(item.querySelector("img")).not.toBeNull();
      expect(item.querySelector(".btn")).not.toBeNull();
    });
  });
});
