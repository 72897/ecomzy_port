# Ecomzy

A small online shop with search, product pages and a cart.

## The problem it solves

In a shop with many products and no search, people scroll, give up and leave. If the cart is empty after a reload, they do not start again.

**What users run into**

- No way to find a product by name, type or price
- No product page, so details are cut off
- A cart that forgets, or that knows only one of each product
- A blank page when the product service is down

## Features

- Search, categories and sorting that are kept in the address, so a result can be shared
- Product pages with similar products
- The products you looked at last
- Wishlist, and a filter for the highest price
- Cart with quantities and total that stays after a reload
- Discount codes: try `WELCOME10`
- Delivery costs, and a hint how much is missing for free delivery
- Built-in product list when the online one cannot be reached

## Built with

- React 19, React Router and Vite
- Redux Toolkit
- Tailwind CSS 4
- [Fake Store API](https://fakestoreapi.com) for demo products

## Run it locally

```bash
git clone https://github.com/72897/ecomzy_port.git
cd ecomzy_port
npm install
npm start
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm start` | Development server |
| `npm run build` | Production build in `build/` |
| `npm test` | Unit tests |

Needs Node.js 22 or newer.

The shop is a demo and takes no payments.

## Author

Kunal Singh, [github.com/72897](https://github.com/72897)
