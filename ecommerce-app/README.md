# ShopEasy — E-Commerce Product Listing App

An interactive product catalog built with **HTML5, CSS3, Bootstrap 5, and
Object-Oriented JavaScript (OOJS)**. Fetches live product data from a REST
API and lets users search, filter by category, and sort in real time.

## Features

- **Live REST API integration** — products are fetched from
  [FakeStoreAPI](https://fakestoreapi.com) using `fetch()` and
  `async/await` (Promise-based async patterns).
- **Search** — debounced, case-insensitive search across title, description,
  and category.
- **Category filter** — dropdown populated dynamically from the API data.
- **Sorting** — by price (asc/desc), rating, or name.
- **Add to cart** — simple cart counter powered by a dedicated `CartManager`
  class.
- **Responsive, mobile-first UI** — built with Bootstrap's grid + custom
  utility classes; tested across breakpoints (mobile, tablet, desktop).
- **Cross-browser friendly** — standard, widely-supported HTML5/CSS3/ES6
  features only (no bleeding-edge APIs).

## Architecture (OOJS)

Business logic and UI behavior are encapsulated in reusable ES6 classes,
each with a single responsibility:

| Class            | File                  | Responsibility                                   |
|------------------|-----------------------|---------------------------------------------------|
| `Product`        | `js/Product.js`       | Data model + per-product helpers (formatting, matching) |
| `ProductService`  | `js/ProductService.js`| REST API calls (`fetch`, async/await, error handling) |
| `ProductStore`   | `js/ProductStore.js`  | In-memory state: search/filter/sort logic          |
| `CartManager`    | `js/CartManager.js`   | Cart state and totals                              |
| `UIRenderer`     | `js/UIRenderer.js`    | All DOM manipulation / rendering                   |
| `App`            | `js/App.js`           | Composition root — wires everything together, binds events |

This separation means the DOM is never touched outside `UIRenderer`, and no
class needs to know about the others' internals — a classic OOJS design.

## Project Structure

```
ecommerce-app/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── Product.js
│   ├── ProductService.js
│   ├── ProductStore.js
│   ├── CartManager.js
│   ├── UIRenderer.js
│   └── App.js
└── README.md
```

## Running the App

No build step or dependencies required — it's plain HTML/CSS/JS with
Bootstrap loaded from a CDN.

1. Download/unzip the project folder.
2. Open `index.html` directly in a browser, **or** serve it locally for
   best results (recommended, since some browsers restrict `fetch` on
   `file://` URLs):

   ```bash
   # Using Python 3
   cd ecommerce-app
   python3 -m http.server 8000
   ```

   Then visit `http://localhost:8000` in your browser.

## Swapping the API

`ProductService` takes a `baseUrl` in its constructor. To point at your own
backend, just change:

```js
this.service = new ProductService("https://your-api.com/api");
```

as long as your API returns objects shaped like:

```json
{
  "id": 1,
  "title": "Product name",
  "price": 29.99,
  "description": "...",
  "category": "electronics",
  "image": "https://...",
  "rating": { "rate": 4.5, "count": 120 }
}
```

## Tools Used

HTML5 · CSS3 · JavaScript (ES6 Classes) · Bootstrap 5 · REST APIs
