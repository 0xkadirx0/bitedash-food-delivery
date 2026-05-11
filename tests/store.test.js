const assert = require("assert");
const {
  addItem,
  updateQuantity,
  calculateTotals,
  createOrder,
  validateCheckout
} = require("../src/store");

let cart = { restaurantId: "", promoCode: "", items: [] };
cart = addItem(cart, "urban-grill", "smash-burger", 2);
cart = addItem(cart, "urban-grill", "loaded-fries", 1);

let totals = calculateTotals({ ...cart, promoCode: "SAVE10" });
assert.equal(totals.lines.length, 2);
assert.ok(totals.subtotal > 20);
assert.ok(totals.discount > 0);
assert.ok(totals.total > totals.subtotal);

cart = updateQuantity(cart, "loaded-fries", 0);
totals = calculateTotals(cart);
assert.equal(totals.lines.length, 1);

const invalid = validateCheckout(cart, { name: "A", phone: "no", address: "x" });
assert.equal(invalid.ok, false);
assert.ok(invalid.errors.length >= 3);

const orderResult = createOrder(addItem(cart, "urban-grill", "classic-lemonade", 1), {
  name: "Abdul Student",
  phone: "5551234567",
  address: "Campus Dorm Building A Room 204",
  paymentMethod: "cash"
});

assert.equal(orderResult.ok, true);
assert.ok(orderResult.order.id.startsWith("BD-"));
assert.equal(orderResult.order.status, "Restaurant preparing");

assert.throws(() => addItem(cart, "missing", "item", 1), /unavailable/);

console.log("BiteDash store tests passed.");
