const searchForm = document.querySelector(".search-card");

if (searchForm) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Search feature connected. Listings page will be added next.");
  });
}

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {
  menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");
  });
}
const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach(function (header) {
  header.addEventListener("click", function () {
    const accordionItem = header.parentElement;
    const icon = header.querySelector("span");

    accordionItem.classList.toggle("active");

    if (accordionItem.classList.contains("active")) {
      icon.textContent = "−";
    } else {
      icon.textContent = "+";
    }
  });
});
// Listings search summary and form refill
const searchSummary = document.getElementById("searchSummary");

if (searchSummary) {
  const params = new URLSearchParams(window.location.search);

  const location = params.get("location")?.trim();
  const price = params.get("price");
  const beds = params.get("beds");
  const baths = params.get("baths");
  const type = params.get("type");

  const activeFilters = [];

  if (location) activeFilters.push(location);
  if (price) activeFilters.push(`$${Number(price).toLocaleString()}+`);
  if (beds) activeFilters.push(`${beds}+ beds`);
  if (baths) activeFilters.push(`${baths}+ baths`);
  if (type) activeFilters.push(type.replace("-", " "));

  if (activeFilters.length > 0) {
    searchSummary.textContent = `Search results for ${activeFilters.join(", ")}.`;
  }

  const locationInput = document.querySelector('input[name="location"]');
  const priceSelect = document.querySelector('select[name="price"]');
  const bedsSelect = document.querySelector('select[name="beds"]');
  const bathsSelect = document.querySelector('select[name="baths"]');
  const typeSelect = document.querySelector('select[name="type"]');

  if (locationInput && location) locationInput.value = location;
  if (priceSelect && price) priceSelect.value = price;
  if (bedsSelect && beds) bedsSelect.value = beds;
  if (bathsSelect && baths) bathsSelect.value = baths;
  if (typeSelect && type) typeSelect.value = type;
}