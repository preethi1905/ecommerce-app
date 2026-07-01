class ProductService {
  constructor(baseUrl = "https://fakestoreapi.com") {
    this.baseUrl = baseUrl;
  }

  /**
   * Fetches all products from the API and maps them to Product instances.
   * @returns {Promise<Product[]>}
   */
  async getAllProducts() {
    try {
      const response = await fetch(`${this.baseUrl}/products`);

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const rawProducts = await response.json();
      return rawProducts.map((item) => new Product(item));
    } catch (error) {
      console.error("ProductService.getAllProducts error:", error);
      throw error;
    }
  }

  /**
   * Fetches the list of distinct product categories.
   * @returns {Promise<string[]>}
   */
  async getCategories() {
    try {
      const response = await fetch(`${this.baseUrl}/products/categories`);

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("ProductService.getCategories error:", error);
      throw error;
    }
  }

  /**
   * Fetches a single product by id.
   * @param {number} id
   * @returns {Promise<Product>}
   */
  async getProductById(id) {
    try {
      const response = await fetch(`${this.baseUrl}/products/${id}`);

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const raw = await response.json();
      return new Product(raw);
    } catch (error) {
      console.error("ProductService.getProductById error:", error);
      throw error;
    }
  }
}
