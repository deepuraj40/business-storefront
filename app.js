const state = {
  products: [],
  category: "All",
  search: "",
  maxPrice: null,
  bag: JSON.parse(localStorage.getItem("northline-bag") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("northline-wishlist") || "[]")
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const productGrid = document.querySelector("#productGrid");
const newGrid = document.querySelector("#newGrid");
const emptyState = document.querySelector("#emptyState");
const resultCount = document.querySelector("#resultCount");
const toast = document.querySelector("#toast");

function saveState() {
  localStorage.setItem("northline-bag", JSON.stringify(state.bag));
  localStorage.setItem("northline-wishlist", JSON.stringify(state.wishlist));
  document.querySelector("#bagCount").textContent = state.bag.length;
  document.querySelector("#wishlistCount").textContent = state.wishlist.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function productCard(product) {
  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;
  const wished = state.wishlist.includes(product.id);
  const swatches = product.colors
    .map(color => `<span class="swatch" style="background:${color}" title="${color}"></span>`)
    .join("");

  return `
    <article class="product-card">
      <div class="product-visual" style="background:${product.gradient}">
        ${discount ? `<span class="badge">${discount}% OFF</span>` : ""}
        <button class="heart ${wished ? "is-active" : ""}" data-wishlist="${product.id}" aria-label="Toggle ${product.name} in wishlist">${wished ? "♥" : "♡"}</button>
        <span aria-hidden="true">${product.initials}</span>
        <button class="quick-add" data-add="${product.id}">Quick add</button>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="brand">${product.category}</p>
        <div class="price-row">
          <span class="price">${money.format(product.price)}</span>
          ${product.compareAt ? `<span class="compare">${money.format(product.compareAt)}</span>` : ""}
        </div>
        <div class="swatches">${swatches}<span>${product.colors.length} colours</span></div>
      </div>
    </article>`;
}

function filteredProducts() {
  return state.products.filter(product => {
    const categoryMatch = state.category === "All" || product.category === state.category;
    const priceMatch = state.maxPrice === null || product.price <= state.maxPrice;
    const searchMatch = product.name.toLowerCase().includes(state.search.toLowerCase());
    return categoryMatch && priceMatch && searchMatch;
  });
}

function render() {
  const products = filteredProducts();
  productGrid.innerHTML = products.map(productCard).join("");
  emptyState.hidden = products.length > 0;
  resultCount.textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;

  const newProducts = state.products.filter(product => product.newArrival).slice(0, 4);
  newGrid.innerHTML = newProducts.map(productCard).join("");
  saveState();
}

function setCategory(category) {
  state.category = category;
  document.querySelectorAll("[data-category]").forEach(button => {
    button.classList.toggle("is-active", button.dataset.category === category);
  });
  render();
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("click", event => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) setCategory(categoryButton.dataset.category);

  const priceButton = event.target.closest("[data-max-price]");
  if (priceButton) {
    state.maxPrice = priceButton.dataset.maxPrice ? Number(priceButton.dataset.maxPrice) : null;
    render();
    document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
  }

  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    state.bag.push(addButton.dataset.add);
    saveState();
    showToast("Added to bag");
  }

  const wishlistButton = event.target.closest("[data-wishlist]");
  if (wishlistButton) {
    const id = wishlistButton.dataset.wishlist;
    state.wishlist = state.wishlist.includes(id)
      ? state.wishlist.filter(item => item !== id)
      : [...state.wishlist, id];
    render();
    showToast(state.wishlist.includes(id) ? "Saved to wishlist" : "Removed from wishlist");
  }
});

document.querySelector("#searchInput").addEventListener("input", event => {
  state.search = event.target.value.trim();
  render();
});

document.querySelector("#bagButton").addEventListener("click", () => {
  showToast(state.bag.length ? `${state.bag.length} item(s) in your bag` : "Your bag is empty");
});

document.querySelector("#wishlistButton").addEventListener("click", () => {
  showToast(state.wishlist.length ? `${state.wishlist.length} item(s) in your wishlist` : "Your wishlist is empty");
});

fetch("products.json")
  .then(response => {
    if (!response.ok) throw new Error("Could not load products.json");
    return response.json();
  })
  .then(products => {
    state.products = products;
    render();
  })
  .catch(() => {
    productGrid.innerHTML = "";
    emptyState.hidden = false;
    emptyState.textContent = "Products could not be loaded. Check products.json.";
  });
