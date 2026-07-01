class CartManager {
  constructor() {
    this._items = new Map(); 
  }

  addItem(product) {
    if (this._items.has(product.id)) {
      this._items.get(product.id).quantity += 1;
    } else {
      this._items.set(product.id, { product, quantity: 1 });
    }
    return this.getItemCount();
  }

  removeItem(productId) {
    this._items.delete(productId);
    return this.getItemCount();
  }

  getItemCount() {
    let count = 0;
    for (const { quantity } of this._items.values()) {
      count += quantity;
    }
    return count;
  }

  getTotal() {
    let total = 0;
    for (const { product, quantity } of this._items.values()) {
      total += product.price * quantity;
    }
    return total;
  }

  getItems() {
    return [...this._items.values()];
  }
}
