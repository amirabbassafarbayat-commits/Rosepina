(function () {
  const STORAGE_KEY = "rosepina_shared_cart_v1";

  const OLD_KEYS = [
    "rosepina-cart",
    "rosepina_cart",
    "rosepina_women_cart_v1"
  ];

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch (e) {
      return [];
    }
  }

  function getCart() {
    return read(STORAGE_KEY);
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event("rosepina-cart-updated"));
  }

  function migrate() {
    if (localStorage.getItem(STORAGE_KEY) !== null) return;

    let merged = [];

    OLD_KEYS.forEach(function (key) {
      const oldCart = read(key);

      oldCart.forEach(function (item) {
        merged.push({
          id: item.id || item.product || item.name,
          product: item.product || item.id || item.name,
          name: item.name || item.product || item.id,
          size: item.size || "",
          color: item.color || "",
          colorName: item.colorName || "",
          quantity: Number(item.quantity) || 1,
          price: Number(item.price) || 0,
          image: item.image || ""
        });
      });
    });

    if (merged.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } else {
      localStorage.setItem(STORAGE_KEY, "[]");
    }
  }

  migrate();

  window.RosepinaCart = {
    key: STORAGE_KEY,
    get: getCart,
    save: saveCart
  };
})();
