(function exposeStore(globalScope) {
  const restaurants = [
    {
      id: "urban-grill",
      name: "Urban Grill",
      cuisine: "American",
      rating: 4.8,
      deliveryMinutes: 25,
      deliveryFee: 2.49,
      minOrder: 8,
      distance: 1.4,
      reviewCount: 1260,
      offer: "Free drink over $25",
      tags: ["Burgers", "Fries", "Popular"],
      color: "#d14d2f",
      menu: [
        { id: "smash-burger", name: "Double Smash Burger", description: "Beef, cheddar, pickles, house sauce", price: 9.99, calories: 780, spicy: false },
        { id: "loaded-fries", name: "Loaded Fries", description: "Crispy fries, cheese sauce, jalapeno", price: 5.49, calories: 520, spicy: true },
        { id: "classic-lemonade", name: "Classic Lemonade", description: "Fresh lemon, mint, light sugar", price: 2.99, calories: 120, spicy: false }
      ]
    },
    {
      id: "sushi-lane",
      name: "Sushi Lane",
      cuisine: "Japanese",
      rating: 4.7,
      deliveryMinutes: 32,
      deliveryFee: 3.25,
      minOrder: 12,
      distance: 2.1,
      reviewCount: 940,
      offer: "15% off rolls",
      tags: ["Sushi", "Seafood", "Fresh"],
      color: "#1f7a8c",
      menu: [
        { id: "salmon-set", name: "Salmon Roll Set", description: "Salmon, avocado, cucumber, sesame", price: 13.5, calories: 610, spicy: false },
        { id: "spicy-tuna", name: "Spicy Tuna Roll", description: "Tuna, chili mayo, scallion", price: 11.75, calories: 560, spicy: true },
        { id: "miso-soup", name: "Miso Soup", description: "Tofu, wakame, spring onion", price: 3.5, calories: 90, spicy: false }
      ]
    },
    {
      id: "green-bowl",
      name: "Green Bowl",
      cuisine: "Healthy",
      rating: 4.6,
      deliveryMinutes: 21,
      deliveryFee: 1.99,
      minOrder: 7,
      distance: 0.9,
      reviewCount: 780,
      offer: "Low delivery fee",
      tags: ["Salads", "Vegan", "Bowls"],
      color: "#2f8f5b",
      menu: [
        { id: "protein-bowl", name: "Protein Power Bowl", description: "Chicken, quinoa, greens, tahini", price: 10.99, calories: 640, spicy: false },
        { id: "vegan-glow", name: "Vegan Glow Salad", description: "Chickpeas, avocado, pumpkin seeds", price: 9.25, calories: 480, spicy: false },
        { id: "berry-smoothie", name: "Berry Smoothie", description: "Berries, banana, oat milk", price: 4.75, calories: 230, spicy: false }
      ]
    },
    {
      id: "pizza-forge",
      name: "Pizza Forge",
      cuisine: "Italian",
      rating: 4.5,
      deliveryMinutes: 29,
      deliveryFee: 2.99,
      minOrder: 10,
      distance: 1.8,
      reviewCount: 1110,
      offer: "Family combo deals",
      tags: ["Pizza", "Pasta", "Family"],
      color: "#b36a00",
      menu: [
        { id: "margherita", name: "Margherita Pizza", description: "Tomato, mozzarella, basil", price: 11.99, calories: 840, spicy: false },
        { id: "arrabbiata", name: "Penne Arrabbiata", description: "Tomato sauce, garlic, chili", price: 8.99, calories: 690, spicy: true },
        { id: "tiramisu", name: "Tiramisu Cup", description: "Coffee, mascarpone, cocoa", price: 4.99, calories: 360, spicy: false }
      ]
    }
  ];

  const promoCodes = {
    SAVE10: { type: "percent", value: 10, minSubtotal: 15 },
    FREEDEL: { type: "delivery", value: 100, minSubtotal: 20 }
  };

  function money(value) {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
  }

  function findRestaurant(restaurantId) {
    return restaurants.find((restaurant) => restaurant.id === restaurantId) || null;
  }

  function findMenuItem(restaurantId, itemId) {
    const restaurant = findRestaurant(restaurantId);
    if (!restaurant) return null;
    return restaurant.menu.find((item) => item.id === itemId) || null;
  }

  function sanitizeQuantity(quantity) {
    const parsed = Number(quantity);
    if (!Number.isFinite(parsed)) return 1;
    return Math.max(1, Math.min(10, Math.trunc(parsed)));
  }

  function addItem(cart, restaurantId, itemId, quantity = 1) {
    const restaurant = findRestaurant(restaurantId);
    const item = findMenuItem(restaurantId, itemId);
    if (!restaurant || !item) {
      throw new Error("Selected item is unavailable.");
    }

    const cleanQuantity = sanitizeQuantity(quantity);
    const existing = Array.isArray(cart?.items) ? cart.items : [];
    const filteredItems = existing.filter((cartItem) => cartItem.restaurantId === restaurantId);
    const match = filteredItems.find((cartItem) => cartItem.itemId === itemId);

    if (match) {
      match.quantity = sanitizeQuantity(match.quantity + cleanQuantity);
    } else {
      filteredItems.push({ restaurantId, itemId, quantity: cleanQuantity });
    }

    return {
      restaurantId,
      promoCode: cart?.restaurantId === restaurantId ? cart?.promoCode || "" : "",
      items: filteredItems
    };
  }

  function updateQuantity(cart, itemId, quantity) {
    const cleanQuantity = Number(quantity);
    const items = (cart.items || [])
      .map((cartItem) => (cartItem.itemId === itemId ? { ...cartItem, quantity: sanitizeQuantity(cleanQuantity) } : cartItem))
      .filter((cartItem) => cleanQuantity > 0 || cartItem.itemId !== itemId);

    return { ...cart, items };
  }

  function removeItem(cart, itemId) {
    return { ...cart, items: (cart.items || []).filter((cartItem) => cartItem.itemId !== itemId) };
  }

  function calculateTotals(cart) {
    const restaurant = findRestaurant(cart.restaurantId);
    const lines = (cart.items || []).map((cartItem) => {
      const item = findMenuItem(cartItem.restaurantId, cartItem.itemId);
      if (!item) return null;
      return {
        ...cartItem,
        name: item.name,
        price: item.price,
        lineTotal: money(item.price * sanitizeQuantity(cartItem.quantity))
      };
    }).filter(Boolean);

    const subtotal = money(lines.reduce((sum, line) => sum + line.lineTotal, 0));
    const deliveryFee = restaurant && subtotal > 0 ? restaurant.deliveryFee : 0;
    const promo = promoCodes[String(cart.promoCode || "").trim().toUpperCase()];
    let discount = 0;
    let promoMessage = "";

    if (promo) {
      if (subtotal < promo.minSubtotal) {
        promoMessage = `Promo requires a $${promo.minSubtotal.toFixed(2)} subtotal.`;
      } else if (promo.type === "percent") {
        discount = money(subtotal * (promo.value / 100));
        promoMessage = `${promo.value}% discount applied.`;
      } else if (promo.type === "delivery") {
        discount = money(deliveryFee);
        promoMessage = "Free delivery applied.";
      }
    } else if (cart.promoCode) {
      promoMessage = "Promo code is not valid.";
    }

    const serviceFee = subtotal > 0 ? money(Math.max(0.99, subtotal * 0.05)) : 0;
    const tax = money((subtotal - discount) * 0.08);
    const total = money(Math.max(0, subtotal - discount + deliveryFee + serviceFee + tax));

    return { restaurant, lines, subtotal, deliveryFee, serviceFee, tax, discount, total, promoMessage };
  }

  function validateCheckout(cart, customer) {
    const totals = calculateTotals(cart);
    const errors = [];

    if (!totals.lines.length) errors.push("Add at least one item to the cart.");
    if (totals.restaurant && totals.subtotal < totals.restaurant.minOrder) {
      errors.push(`Minimum order for ${totals.restaurant.name} is $${totals.restaurant.minOrder.toFixed(2)}.`);
    }
    if (!customer.name || customer.name.trim().length < 2) errors.push("Enter your full name.");
    if (!/^[0-9 +()-]{7,18}$/.test(customer.phone || "")) errors.push("Enter a valid phone number.");
    if (!customer.address || customer.address.trim().length < 8) errors.push("Enter a complete delivery address.");

    return { ok: errors.length === 0, errors, totals };
  }

  function createOrder(cart, customer) {
    const validation = validateCheckout(cart, customer);
    if (!validation.ok) return validation;

    const orderId = `BD-${Date.now().toString().slice(-6)}`;
    return {
      ok: true,
      order: {
        id: orderId,
        customer: {
          name: customer.name.trim(),
          phone: customer.phone.trim(),
          address: customer.address.trim(),
          paymentMethod: customer.paymentMethod
        },
        totals: validation.totals,
        eta: validation.totals.restaurant.deliveryMinutes,
        status: "Restaurant preparing",
        createdAt: new Date().toISOString()
      }
    };
  }

  globalScope.BiteDashStore = {
    restaurants,
    promoCodes,
    addItem,
    updateQuantity,
    removeItem,
    calculateTotals,
    createOrder,
    validateCheckout,
    findRestaurant,
    findMenuItem,
    money
  };

  if (typeof module !== "undefined") {
    module.exports = globalScope.BiteDashStore;
  }
})(typeof window !== "undefined" ? window : globalThis);
