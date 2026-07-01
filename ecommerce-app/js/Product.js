class Product {
  constructor({ id, title, price, description, category, image, rating }) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.description = description || "";
    this.category = category;
    this.image = image;
    this.ratingRate = rating?.rate ?? 0;
    this.ratingCount = rating?.count ?? 0;
  }
  get formattedPrice() {
    return `$${Number(this.price).toFixed(2)}`;
  }
  get roundedRating() {
    return Math.round(this.ratingRate);
  }
  get starDisplay() {
    const full = this.roundedRating;
    return "★".repeat(full) + "☆".repeat(5 - full);
  }

  /**
   * Checks whether this product matches a free-text search query.
   * Searches both title and description, case-insensitively.
   * @param {string} query
   * @returns {boolean}
   */
  matchesSearch(query) {
    if (!query) return true;
    const q = query.trim().toLowerCase();
    return (
      this.title.toLowerCase().includes(q) ||
      this.description.toLowerCase().includes(q) ||
      this.category.toLowerCase().includes(q)
    );
  }

  /**
   * Checks whether this product belongs to the given category.
   * @param {string} category
   * @returns {boolean}
   */
  matchesCategory(category) {
    if (!category || category === "all") return true;
    return this.category === category;
  }
}
