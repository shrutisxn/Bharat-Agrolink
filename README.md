# Bharat Agrolink — Mini Agriculture Marketplace

A clean, friendly, end-to-end mini marketplace built for the **Bharat Agrolink Technical Assessment**. It lets farmers and buyers browse agricultural products, manage a stock-safe shopping cart, view seller-wise order summaries with 18% GST, check in, pay through multiple options, print/download a payment receipt, and manage live inventory from an Admin Panel.

## What's Inside

- **`index.html`** — Complete standalone web application (double-click to run in any modern browser, no build step or server required).
- **`data/products.json`** — Sample JSON product database including the required assessment products (Wheat Seeds, Urea Fertilizer, Mustard Seeds) plus companion farm inputs.
- **`api/marketplace_api.js`** — Reusable Product Listing filter & Seller-wise Order/GST Calculation logic.

## Features Covered

1. **Product Listing** — Shows product name, photo, price (`₹`), seller, unit size, and live stock status. Includes category filters (`All`, `Seeds`, `Fertilizers`, `Crop Care`), search bar, and an "In stock only" toggle. Out-of-stock products (**Mustard Seeds**) disable the Add to Cart button.
2. **Stock-Safe Shopping Cart** — Add items, increase/decrease quantity with live stock clamping (cannot exceed available stock), remove items, or clear the cart.
3. **Order Summary (Seller-wise)** — Groups cart items by seller (`Seller A`, `Seller B`, etc.), shows each seller's subtotal, overall subtotal, simplified 18% GST, and final total.
4. **Customer Check-In** — Quick friendly onboarding form to save buyer name, mobile, email, and delivery address (auto-fills checkout).
5. **Checkout & Payment Options** — Review delivery details and choose between **UPI**, **Credit/Debit Card**, **Net Banking**, or **Cash on Delivery**.
6. **Payment Receipt** — Printable GST invoice/receipt with unique Receipt ID, timestamp, seller-wise item table, Print button, and `.txt` Download button.
7. **Admin Panel** — KPI summary cards, inline stock `+`/`−` controls, Add/Edit/Delete products, Order History with View Receipt, and a built-in **API & JSON Database Explorer** (`/api/products` and `/api/cart/calculate`).

## Verification Test Case

Click **"Load Sample Cart (₹1,534)"** on the home banner to verify the assessment example:

- **Wheat Seeds** (`Seller A`) × 2 = `₹1,000`
- **Urea Fertilizer** (`Seller B`) × 1 = `₹300`

| Calculation | Amount |
| :--- | ---: |
| Subtotal | ₹1,300 |
| GST (18%) | ₹234 |
| **Final Total** | **₹1,534** |

> *Note: Flat 18% GST is used for this technical assessment. In a production marketplace, each agricultural input follows product-wise HSN/GST classifications and tax-inclusive/exclusive pricing rules.*

## Short Explanation of Logic

- **Product Listing (`listProducts`)**: Filters the live product array by selected category, case-insensitive search term (name, seller, or category), and optional in-stock toggle.
- **Stock Guard**: Every `addToCart` and `updateCartQty` check compares the requested quantity against `product.stock` and blocks any increment once stock is reached. Products with `stock === 0` render disabled controls.
- **Seller-wise Grouping & GST (`calculateOrderSummary`)**: Iterates through the cart map, clamps quantities to live stock, groups line items under a map keyed by `product.seller`, computes `sellerSubtotal`, sums the grand `subtotal`, applies `Math.round(subtotal * 0.18 * 100) / 100`, and returns the final `total`.
- **Checkout Stock Deduction**: Placing an order deducts ordered quantities directly from the live product inventory, persists state in `localStorage`, creates a timestamped receipt record, and clears the cart.
