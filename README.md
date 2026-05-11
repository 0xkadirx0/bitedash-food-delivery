# BiteDash Food Delivery

BiteDash is a responsive online food delivery web app. Users can browse restaurants, search meals, filter by cuisine, add food to a cart, apply promo codes, complete checkout, and view an order tracking timeline.

## Project Team

- AbdulKader Barakat — 229913331
- Sami Atalay Serbet — 2309111039
- Fadel Sarraj — 220911541
- Abdulilah Al Rifai — 2309116154
- Ahmet Masri — 2309116264

## GitHub URL

Add your submitted repository link here after uploading:

`https://github.com/YOUR-USERNAME/bitedash-food-delivery`

## Critical Screenshots

The repository includes running-app screenshots in the `screenshots` directory:

![BiteDash homepage](screenshots/bitedash-desktop.png)

![BiteDash restaurants](screenshots/bitedash-restaurants.png)

## Main Features

- Restaurant cards with cuisine, rating, delivery time, delivery fee, and minimum order.
- Search by restaurant, cuisine, tag, or menu item.
- Filters for cuisine and sorting by recommendation, rating, delivery time, and delivery fee.
- Restaurant-specific menu browsing.
- Cart management with quantity increase, decrease, remove, and clear actions.
- Promo code support:
  - `SAVE10` gives 10% off when subtotal is at least $15.
  - `FREEDEL` removes delivery fee when subtotal is at least $20.
- Checkout form with validation for name, phone number, address, minimum order, and empty cart.
- Order confirmation with generated order ID and delivery tracking status.
- Local cart persistence with `localStorage`.
- Automated tests for cart, totals, promo codes, checkout validation, order creation, and invalid item handling.

## Technology

- HTML, CSS, and JavaScript.
- Modular business logic in `src/store.js`.
- UI rendering and event handling in `src/app.js`.
- Responsive styling in `src/styles.css`.
- Local Node.js static server in `server.js`.
- Test coverage in `tests/store.test.js`.

## How To Run

```bash
npm start
```

Open:

```text
http://localhost:4173
```

For a ready demo cart, open:

```text
http://localhost:4173/?demo=1
```

## How To Test

```bash
npm test
```

## Robustness And Edge Cases

- Cart quantities are clamped between 1 and 10.
- Invalid restaurant or menu item IDs throw a safe error instead of corrupting the cart.
- Switching restaurants resets the cart to avoid mixing items from different restaurants.
- Checkout prevents empty orders and orders below the restaurant minimum.
- Phone, name, and address are validated before order creation.
- Promo codes are checked for validity and minimum subtotal.
- User-controlled text is escaped before rendering.
- The local server normalizes paths to reduce directory traversal risk and sends basic security headers.

## Presentation Guide

Do not read the slides word for word. Explain the project naturally:

- Start with the problem: customers need a simple way to order food online.
- Show the app workflow: browse restaurants, add food, apply promo, checkout, track order.
- Explain the technical structure: `store.js` handles business rules, `app.js` handles UI, tests verify core logic.
- Highlight robustness: validation, promo rules, cart limits, local persistence, safe rendering.
- Finish with future improvements: user login, live courier map, backend database, payment gateway.

Recommended 5 minute timing:

- 0:00-0:40 project idea and target users.
- 0:40-1:50 live demo of browsing and cart.
- 1:50-3:20 technical implementation.
- 3:20-4:20 validation, edge cases, and tests.
- 4:20-5:00 future improvements and conclusion.
