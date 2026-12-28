/**
 * Bharat Agrolink — Product Listing API & Order Calculation Module
 * Pure JavaScript logic suitable for Node.js or browser integration.
 */

const GST_RATE = 0.18;

/**
 * Filter products by category, search query, and stock status.
 */
function listProducts(products, { category = 'All', search = '', inStockOnly = false } = {}) {
  const query = search.trim().toLowerCase();
  return products.filter(p => {
    const matchCategory = category === 'All' || p.category === category;
    const matchSearch =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.seller.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    const matchStock = !inStockOnly || p.stock > 0;
    return matchCategory && matchSearch && matchStock;
  });
}

/**
 * Group cart items by seller, clamp quantities to available stock,
 * and calculate Subtotal, GST (18%), and Final Order Total.
 */
function calculateOrderSummary(products, cartMap) {
  const sellerGroups = {};
  let subtotal = 0;
  let totalItems = 0;

  Object.entries(cartMap).forEach(([productId, qty]) => {
    if (qty <= 0) return;
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    // Never allow quantity above live stock
    const safeQty = Math.min(qty, product.stock);
    const lineTotal = product.price * safeQty;

    subtotal += lineTotal;
    totalItems += safeQty;

    if (!sellerGroups[product.seller]) {
      sellerGroups[product.seller] = {
        seller: product.seller,
        items: [],
        sellerSubtotal: 0
      };
    }

    sellerGroups[product.seller].items.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: safeQty,
      lineTotal
    });
    sellerGroups[product.seller].sellerSubtotal += lineTotal;
  });

  const gstAmount = Math.round(subtotal * GST_RATE * 100) / 100;
  const total = Math.round((subtotal + gstAmount) * 100) / 100;

  return {
    sellerGroups: Object.values(sellerGroups),
    totalItems,
    subtotal,
    gstRate: GST_RATE,
    gstAmount,
    total
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GST_RATE, listProducts, calculateOrderSummary };
}
