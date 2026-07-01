class App {
  constructor() {
    this.service = new ProductService();
    this.store = new ProductStore();
    this.cart = new CartManager();
    this.ui = new UIRenderer({
      gridSelector: "#productGrid",
      categorySelectSelector: "#categorySelect",
      resultCountSelector: "#resultCount",
      emptyStateSelector: "#emptyState",
      loadingSelector: "#loadingIndicator",
      errorSelector: "#errorAlert",
      cartCountSelector: "#cartCountValue",
    });

    this._searchDebounceTimer = null;
  }
  async init() {
    this._bindStaticEvents();
    await this._loadProducts();
  }

  /** @private Fetches products from the API and performs the first render. */
  async _loadProducts() {
    this.ui.showLoading();
    this.ui.hideError();

    try {
      const products = await this.service.getAllProducts();
      this.store.setProducts(products);
      this.ui.renderCategoryOptions(this.store.getCategories());
      this._render();
    } catch (error) {
      this.ui.showError(
        "We couldn't load products right now. Please check your connection and try again."
      );
    } finally {
      this.ui.hideLoading();
    }
  }

  /** @private Re-renders the product grid based on current store filters. */
  _render() {
    const visibleProducts = this.store.getVisibleProducts();
    this.ui.renderProducts(visibleProducts);
  }

  /** @private Wires up search, filter, sort, reset, and add-to-cart events. */
  _bindStaticEvents() {
    const searchInput = document.querySelector("#searchInput");
    const categorySelect = document.querySelector("#categorySelect");
    const sortSelect = document.querySelector("#sortSelect");
    const resetBtn = document.querySelector("#resetBtn");
    const grid = document.querySelector("#productGrid");

    searchInput.addEventListener("input", (e) => {
      clearTimeout(this._searchDebounceTimer);
      const value = e.target.value;
      this._searchDebounceTimer = setTimeout(() => {
        this.store.setSearch(value);
        this._render();
      }, 250);
    });

    categorySelect.addEventListener("change", (e) => {
      this.store.setCategory(e.target.value);
      this._render();
    });

    sortSelect.addEventListener("change", (e) => {
      this.store.setSort(e.target.value);
      this._render();
    });

    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      categorySelect.value = "all";
      sortSelect.value = "default";
      this.store.resetFilters();
      this._render();
    });

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-product-id]");
      if (!btn) return;

      const productId = Number(btn.getAttribute("data-product-id"));
      const product = this.store
        .getVisibleProducts()
        .find((p) => p.id === productId);

      if (product) {
        const count = this.cart.addItem(product);
        this.ui.updateCartCount(count);
        this._flashButton(btn);
      }
    });
  }

  /** @private Small visual confirmation when a product is added to the cart. */
  _flashButton(button) {
    const original = button.innerHTML;
    button.innerHTML = `<i class="bi bi-check2"></i> Added`;
    button.disabled = true;
    setTimeout(() => {
      button.innerHTML = original;
      button.disabled = false;
    }, 800);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const app = new App();
  app.init();
});
