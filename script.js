// Activated Page
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach((link) => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
  link.addEventListener("click", function () {
    navLinks.forEach((nav) => nav.classList.remove("active"));
    this.classList.add("active");
  });
});

// Scrolling Images
const track = document.getElementById("sliderTrack");
const trackContent = track.innerHTML;
track.innerHTML += trackContent;
let sliderPosition = 0;

function moveSlider() {
  sliderPosition -= 0.8;
  if (Math.abs(sliderPosition) >= track.scrollWidth / 2) {
    sliderPosition = 0;
  }
  track.style.transform = `translateX(${sliderPosition}px)`;
  requestAnimationFrame(moveSlider);
}
moveSlider();

// Related Search
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchIcon = document.getElementById("searchIcon");
const movieCards = document.querySelectorAll(".movie-card");
const resultsDiv = document.getElementById("results");
const moviesSection = document.querySelector(".movies-section");
const footer = document.querySelector(".footer");

// Track if search is active
let isSearchActive = false;
let lastSearchQuery = ""; // Track the last searched query

// Actual search function
function performSearch() {
  const query = searchInput.value.toLowerCase().trim();
  lastSearchQuery = query; // Store the current search query
  let anyMatch = false;

  movieCards.forEach((card) => {
    const title = card
      .querySelector(".movie-info h3")
      .textContent.toLowerCase();
    if (title.includes(query)) {
      card.style.display = "block";
      anyMatch = true;
    } else {
      card.style.display = "none";
    }
  });

  if (!anyMatch && query !== "") {
    resultsDiv.textContent = "No Result Found...";
    moviesSection.style.display = "none";
    if (pagination) pagination.style.display = "none";
    footer.style.display = "none";
  } else {
    resultsDiv.textContent = "";
    moviesSection.style.display = "block";
    if (pagination) pagination.style.display = "flex";
    footer.style.display = "block";
  }

  // Change icon to close when search is performed
  if (query !== "") {
    searchIcon.classList.remove("ri-search-line");
    searchIcon.classList.add("ri-close-line");
    isSearchActive = true;
  }
}

// Search reset function
function resetSearch() {
  searchInput.value = "";
  lastSearchQuery = "";
  resultsDiv.textContent = "";
  movieCards.forEach((card) => {
    card.style.display = "block";
  });
  searchIcon.classList.remove("ri-close-line");
  searchIcon.classList.add("ri-search-line");
  moviesSection.style.display = "block";
  if (pagination) pagination.style.display = "flex";
  footer.style.display = "block";
  isSearchActive = false;
}

// Search button click
searchBtn.addEventListener("click", () => {
  if (searchIcon.classList.contains("ri-search-line")) {
    performSearch();
  } else {
    resetSearch();
  }
});

// Enter key press for search
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    performSearch();
  }
});

// Input monitoring with dynamic icon changes
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();

  if (query === "") {
    resetSearch();
  } else if (isSearchActive && query !== lastSearchQuery) {
    // User is editing the search after a search was performed
    searchIcon.classList.remove("ri-close-line");
    searchIcon.classList.add("ri-search-line");
    isSearchActive = false;

    // Reset the display to show all movies
    resultsDiv.textContent = "";
    movieCards.forEach((card) => {
      card.style.display = "block";
    });
    moviesSection.style.display = "block";
    if (pagination) pagination.style.display = "flex";
    footer.style.display = "block";
  }
});
