/**
 * UIRenderer.js
 * ---------------------------------------------------------------------------
 * Handles all DOM manipulation / rendering. Keeping this as its own class
 * means ProductStore and ProductService never touch the DOM directly —
 * a clean separation between business logic and UI behavior (OOJS).
 * ---------------------------------------------------------------------------
 */
class UIRenderer {
  constructor({
    gridSelector,
    categorySelectSelector,
    resultCountSelector,
    emptyStateSelector,
    loadingSelector,
    errorSelector,
    cartCountSelector,
  }) {
    this.grid = document.querySelector(gridSelector);
    this.categorySelect = document.querySelector(categorySelectSelector);
    this.resultCount = document.querySelector(resultCountSelector);
    this.emptyState = document.querySelector(emptyStateSelector);
    this.loadingIndicator = document.querySelector(loadingSelector);
    this.errorAlert = document.querySelector(errorSelector);
    this.cartCountValue = document.querySelector(cartCountSelector);
  }

  showLoading() {
    this.loadingIndicator.classList.remove("d-none");
    this.errorAlert.classList.add("d-none");
  }

  hideLoading() {
    this.loadingIndicator.classList.add("d-none");
  }

  showError(message) {
    this.errorAlert.textContent = message;
    this.errorAlert.classList.remove("d-none");
  }

  hideError() {
    this.errorAlert.classList.add("d-none");
  }

  /** Populates the category <select> dropdown from a list of category strings. */
  renderCategoryOptions(categories) {
    // Preserve the "All Categories" option, then append the rest.
    const existing = new Set(
      [...this.categorySelect.options].map((opt) => opt.value)
    );

    categories.forEach((category) => {
      if (existing.has(category)) return;
      const option = document.createElement("option");
      option.value = category;
      option.textContent = this._capitalize(category);
      this.categorySelect.appendChild(option);
    });
  }

  /**
   * Renders the product grid given an array of Product instances.
   * @param {Product[]} products
   */
  renderProducts(products) {
    this.grid.innerHTML = "";

    if (products.length === 0) {
      this.emptyState.classList.remove("d-none");
      this.resultCount.textContent = "0 products found";
      return;
    }

    this.emptyState.classList.add("d-none");
    this.resultCount.textContent = `${products.length} product${
      products.length === 1 ? "" : "s"
    } found`;

    const fragment = document.createDocumentFragment();
    products.forEach((product) => {
      fragment.appendChild(this._buildCard(product));
    });
    this.grid.appendChild(fragment);
  }

  updateCartCount(count) {
    this.cartCountValue.textContent = count;
  }

  /** @private Builds a single Bootstrap column + card for a product. */
  _buildCard(product) {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4 col-xl-3";

    col.innerHTML = `
      <div class="card product-card">
        <div class="product-img-wrap">
          <img src="${product.image}" alt="${this._escapeHtml(product.title)}" loading="lazy" />
        </div>
        <div class="card-body d-flex flex-column">
          <span class="badge category-badge mb-2 align-self-start">${this._escapeHtml(
            product.category
          )}</span>
          <h6 class="card-title">${this._escapeHtml(product.title)}</h6>
          <div class="rating-stars mb-2">
            ${product.starDisplay} <span class="text-muted">(${product.ratingCount})</span>
          </div>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <span class="price">${product.formattedPrice}</span>
            <button
              class="btn btn-sm btn-add-cart"
              data-product-id="${product.id}"
            >
              <i class="bi bi-cart-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    `;

    return col;
  }

  /** @private */
  _capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /** @private Basic HTML-escaping to avoid injection when rendering API text. */
  _escapeHtml(str = "") {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
}
