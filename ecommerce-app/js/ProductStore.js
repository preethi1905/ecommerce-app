class ProductStore {
  constructor(products = []) {
    this._allProducts = products; // master, untouched list
    this._filters = {
      search: "",
      category: "all",
      sort: "default",
    };
  }

  setProducts(products) {
    this._allProducts = products;
  }

  getCategories() {
    const categories = this._allProducts.map((p) => p.category);
    return [...new Set(categories)];
  }

  setSearch(query) {
    this._filters.search = query;
    return this;
  }

  setCategory(category) {
    this._filters.category = category;
    return this;
  }

  setSort(sortOption) {
    this._filters.sort = sortOption;
    return this;
  }

  resetFilters() {
    this._filters = { search: "", category: "all", sort: "default" };
    return this;
  }

  get filters() {
    return { ...this._filters };
  }

  /**
   * Applies current search + category filters, then sort, and
   * returns the resulting Product[] without mutating the master list.
   * @returns {Product[]}
   */
  getVisibleProducts() {
    const { search, category, sort } = this._filters;

    let result = this._allProducts.filter(
      (product) =>
        product.matchesSearch(search) && product.matchesCategory(category)
    );

    result = this._applySort(result, sort);

    return result;
  }

  /** @private */
  _applySort(products, sortOption) {
    const sorted = [...products];

    switch (sortOption) {
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price);
      case "rating-desc":
        return sorted.sort((a, b) => b.ratingRate - a.ratingRate);
      case "name-asc":
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sorted;
    }
  }
}
