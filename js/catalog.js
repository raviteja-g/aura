document.addEventListener("DOMContentLoaded", () => {
  renderProducts(PRODUCTS);
  initFilters();
  updateResultCount(PRODUCTS.length);
});

function renderProducts(list) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  if (!list.length) {
    grid.innerHTML = `<div class="no-results">
      <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <p>No sarees match your filters.</p>
      <button class="btn btn--outline" onclick="resetFilters()">Clear Filters</button>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(product => productCard(product)).join("");

  grid.querySelectorAll(".product-img").forEach(img => {
    img.addEventListener("error", function () {
      this.src = `https://picsum.photos/seed/saree${this.dataset.seed}/600/800`;
    });
  });
}

function productCard(p) {
  const discount = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;

  const badge = p.badge
    ? `<span class="card-badge card-badge--${p.badge.toLowerCase().replace(/\s/g, "-")}">${p.badge}</span>`
    : "";

  const stars = renderStars(p.rating);
  const silkClass = p.silkType === "Pure Silk" ? "pure" : "semi";

  return `
  <article class="product-card reveal" data-id="${p.id}">
    <div class="card-image-wrap">
      <img
        class="card-img product-img"
        src="${p.image}"
        alt="${p.name}"
        data-seed="${p.id}"
        loading="lazy"
        width="600" height="800"
      />
      ${badge}
      ${discount > 0 ? `<span class="card-discount">-${discount}%</span>` : ""}
      <button class="card-wishlist" aria-label="Save to wishlist" title="Save">
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </div>
    <div class="card-body">
      <div class="card-meta-row">
        <span class="card-category">${p.category}</span>
        <span class="silk-pill silk-pill--${silkClass}">${p.silkType}</span>
      </div>
      <h3 class="card-name">${p.name}</h3>
      <p class="card-fabric">${p.fabric} · ${p.color}</p>
      <div class="card-rating">
        ${stars}
        <span class="card-reviews">(${p.reviews})</span>
      </div>
      <div class="card-price">
        <span class="price-current">${formatPrice(p.price)}</span>
        ${p.originalPrice ? `<span class="price-original">${formatPrice(p.originalPrice)}</span>` : ""}
      </div>
      <div class="card-actions">
        <button class="btn btn--primary btn--sm" onclick="addToCart(${p.id}); this.textContent='✓ Added'; setTimeout(()=>this.textContent='Add to Cart',1800)">Add to Cart</button>
        <a class="btn btn--whatsapp btn--sm" href="${buildWhatsAppLink(p)}" target="_blank" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
          Order
        </a>
      </div>
    </div>
  </article>`;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    '<span class="stars" aria-label="Rating: ' + rating + ' out of 5">' +
    "★".repeat(full) +
    (half ? "½" : "") +
    "☆".repeat(empty) +
    `<span class="rating-num">${rating}</span>` +
    "</span>"
  );
}

function initFilters() {
  const silkBtns = document.querySelectorAll(".filter-silk");
  const catBtns  = document.querySelectorAll(".filter-cat");
  const colorSel = document.getElementById("filter-color");
  const priceSel = document.getElementById("filter-price");
  const sortSel  = document.getElementById("filter-sort");
  const searchInput = document.getElementById("filter-search");

  silkBtns.forEach(btn => btn.addEventListener("click", () => {
    silkBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilters();
  }));

  catBtns.forEach(btn => btn.addEventListener("click", () => {
    catBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilters();
  }));

  [colorSel, priceSel, sortSel, searchInput].forEach(el => {
    if (!el) return;
    el.addEventListener("change", applyFilters);
    el.addEventListener("input", applyFilters);
  });
}

function applyFilters() {
  const activeSilk = document.querySelector(".filter-silk.active")?.dataset.silk || "All";
  const activeCat  = document.querySelector(".filter-cat.active")?.dataset.cat  || "All";
  const color  = document.getElementById("filter-color")?.value  || "all";
  const price  = document.getElementById("filter-price")?.value  || "all";
  const sort   = document.getElementById("filter-sort")?.value   || "default";
  const search = (document.getElementById("filter-search")?.value || "").toLowerCase().trim();

  let list = [...PRODUCTS];

  if (activeSilk !== "All") list = list.filter(p => p.silkType === activeSilk);
  if (activeCat  !== "All") list = list.filter(p => p.category === activeCat);
  if (color !== "all") list = list.filter(p => p.colorFamily === color);
  if (price !== "all") {
    const [min, max] = price.split("-").map(Number);
    list = list.filter(p => max ? (p.price >= min && p.price <= max) : p.price >= min);
  }
  if (search) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.silkType.toLowerCase().includes(search) ||
      p.fabric.toLowerCase().includes(search) ||
      p.color.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search)
    );
  }

  if (sort === "price-asc")  list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "rating")     list.sort((a, b) => b.rating - a.rating);
  else if (sort === "newest") list = list.filter(p => p.category === "New Arrivals").concat(list.filter(p => p.category !== "New Arrivals"));

  renderProducts(list);
  updateResultCount(list.length);
  setTimeout(() => initScrollReveal(), 50);
}

function resetFilters() {
  document.querySelectorAll(".filter-silk").forEach((b, i) => b.classList.toggle("active", i === 0));
  document.querySelectorAll(".filter-cat").forEach((b, i)  => b.classList.toggle("active", i === 0));
  ["filter-color", "filter-price", "filter-sort"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = el.options[0].value;
  });
  const s = document.getElementById("filter-search");
  if (s) s.value = "";
  renderProducts(PRODUCTS);
  updateResultCount(PRODUCTS.length);
}

function updateResultCount(n) {
  const el = document.getElementById("result-count");
  if (el) el.textContent = `${n} saree${n !== 1 ? "s" : ""} found`;
}
