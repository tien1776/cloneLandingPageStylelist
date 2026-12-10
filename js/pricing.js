/* Mycelia Lab — shared cart pricing (subtotal, shipping, tax, total) */
window.MYLP = (() => {
  const PRICES = { "Oyster Kit": 34, "Lion's Mane Kit": 39, "Reishi Kit": 44, "Golden Enoki Kit": 36 };
  const IMAGES = {
    "Oyster Kit": "assets/kit-oyster.jpg",
    "Lion's Mane Kit": "assets/kit-lions-mane.jpg",
    "Reishi Kit": "assets/kit-reishi.jpg",
    "Golden Enoki Kit": "assets/kit-enoki.jpg",
  };
  const TAX_RATE = 0.08;
  const SHIP = { standard: 5.99, express: 12.99 };
  const FREE_SHIP_OVER = 75;

  const subtotal = (cart) =>
    Object.entries(cart).reduce((sum, [name, qty]) => sum + (PRICES[name] || 0) * qty, 0);

  const shippingFee = (cart, method = "standard") => {
    if (method === "standard" && subtotal(cart) >= FREE_SHIP_OVER) return 0;
    return SHIP[method] != null ? SHIP[method] : SHIP.standard;
  };

  const tax = (cart) => subtotal(cart) * TAX_RATE;

  const total = (cart, method) => subtotal(cart) + shippingFee(cart, method) + tax(cart);

  const money = (n) => "$" + n.toFixed(2);

  return { PRICES, IMAGES, TAX_RATE, SHIP, FREE_SHIP_OVER, subtotal, shippingFee, tax, total, money };
})();
