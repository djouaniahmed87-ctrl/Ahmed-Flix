/**
 * @jest-environment jsdom
 */

const { matchesSearch, filterMovieCards, applyOverlayHover } = require("../js/script");

// ---------------------------------------------------------------------------
// matchesSearch
// ---------------------------------------------------------------------------
describe("matchesSearch", () => {
  it("returns true when query matches the title", () => {
    expect(matchesSearch("Lilo & Stitch", "A Disney movie", "lilo")).toBe(true);
  });

  it("returns true when query matches the description", () => {
    expect(matchesSearch("Lilo & Stitch", "A Disney movie", "disney")).toBe(true);
  });

  it("is case-insensitive", () => {
    expect(matchesSearch("LILO", "desc", "lilo")).toBe(true);
    expect(matchesSearch("lilo", "desc", "LILO")).toBe(true);
  });

  it("returns false when query matches neither title nor description", () => {
    expect(matchesSearch("Lilo & Stitch", "A Disney movie", "batman")).toBe(false);
  });

  it("returns true for an empty query (matches everything)", () => {
    expect(matchesSearch("Any Title", "Any Desc", "")).toBe(true);
  });

  it("handles Arabic text in title and description", () => {
    expect(matchesSearch("فيلم عربي", "وصف الفيلم", "عربي")).toBe(true);
    expect(matchesSearch("فيلم عربي", "وصف الفيلم", "وصف")).toBe(true);
  });

  it("returns false for partial mismatch", () => {
    expect(matchesSearch("Snow White", "Fantasy musical", "snowx")).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// filterMovieCards
// ---------------------------------------------------------------------------
describe("filterMovieCards", () => {
  function createCard(title, desc) {
    var card = document.createElement("div");
    card.classList.add("movie-card");
    var overlay = document.createElement("div");
    overlay.classList.add("movie-overlay");
    var h3 = document.createElement("h3");
    h3.textContent = title;
    var p = document.createElement("p");
    p.textContent = desc;
    overlay.appendChild(h3);
    overlay.appendChild(p);
    card.appendChild(overlay);
    return card;
  }

  it("shows cards that match and hides those that do not", () => {
    var cards = [
      createCard("Lilo & Stitch (2025)", "Disney live-action"),
      createCard("Mickey 17 (2025)", "Sci-fi comedy"),
      createCard("Snow White (2025)", "Disney fantasy musical"),
    ];

    filterMovieCards(cards, "disney");

    expect(cards[0].style.display).toBe("block");
    expect(cards[1].style.display).toBe("none");
    expect(cards[2].style.display).toBe("block");
  });

  it("shows all cards for an empty query", () => {
    var cards = [
      createCard("A", "x"),
      createCard("B", "y"),
    ];

    filterMovieCards(cards, "");

    expect(cards[0].style.display).toBe("block");
    expect(cards[1].style.display).toBe("block");
  });

  it("hides all cards when nothing matches", () => {
    var cards = [
      createCard("A", "x"),
      createCard("B", "y"),
    ];

    filterMovieCards(cards, "zzzzz");

    expect(cards[0].style.display).toBe("none");
    expect(cards[1].style.display).toBe("none");
  });

  it("skips cards without overlay elements", () => {
    var plain = document.createElement("div");
    plain.classList.add("movie-card");
    // no .movie-overlay child

    // should not throw
    expect(() => filterMovieCards([plain], "test")).not.toThrow();
    // display should remain unchanged (empty string)
    expect(plain.style.display).toBe("");
  });

  it("matches on description even when title does not match", () => {
    var card = createCard("Title Only", "hidden keyword");
    filterMovieCards([card], "hidden");
    expect(card.style.display).toBe("block");
  });
});

// ---------------------------------------------------------------------------
// applyOverlayHover
// ---------------------------------------------------------------------------
describe("applyOverlayHover", () => {
  function createCardWithOverlay() {
    var card = document.createElement("div");
    card.classList.add("movie-card");
    var overlay = document.createElement("div");
    overlay.classList.add("movie-overlay");
    card.appendChild(overlay);
    return { card, overlay };
  }

  it("sets overlay background to rgba(0,0,0,0.75) on mouseenter", () => {
    var { card, overlay } = createCardWithOverlay();
    applyOverlayHover(card);

    card.dispatchEvent(new Event("mouseenter"));
    expect(overlay.style.background).toBe("rgba(0, 0, 0, 0.75)");
  });

  it("sets overlay background to rgba(0,0,0,0.6) on mouseleave", () => {
    var { card, overlay } = createCardWithOverlay();
    applyOverlayHover(card);

    card.dispatchEvent(new Event("mouseenter"));
    card.dispatchEvent(new Event("mouseleave"));
    expect(overlay.style.background).toBe("rgba(0, 0, 0, 0.6)");
  });

  it("does not throw when card has no overlay", () => {
    var card = document.createElement("div");
    expect(() => applyOverlayHover(card)).not.toThrow();
  });

  it("handles multiple enter/leave cycles", () => {
    var { card, overlay } = createCardWithOverlay();
    applyOverlayHover(card);

    for (var i = 0; i < 3; i++) {
      card.dispatchEvent(new Event("mouseenter"));
      expect(overlay.style.background).toBe("rgba(0, 0, 0, 0.75)");
      card.dispatchEvent(new Event("mouseleave"));
      expect(overlay.style.background).toBe("rgba(0, 0, 0, 0.6)");
    }
  });
});
