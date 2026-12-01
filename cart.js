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
(function () {
  const STORAGE_KEY = "rosepina_shared_cart_v1";

  const OLD_KEYS = [
    "rosepina-cart",
    "rosepina_cart",
    "rosepina_women_cart_v1"
  ];

  const INDEX_PRODUCTS = {
    cream: {
      name: "جردن وان کرم سفید",
      price: 3000000,
      image: "images/cream-sneaker.png"
    },
    black: {
      name: "جردن وان مشکی",
      price: 3000000,
      image: "images/black-sneaker.png"
    },
    set: {
      name: "ست هرمس",
      price: 12800000,
      image: "images/women-set.jpg"
    },
    bag: {
      name: "کیف پرادا",
      price: 5800000,
      image: "images/women-bag.jpg"
    }
  };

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
        const productId = item.id || item.product || item.name;
        const productInfo = INDEX_PRODUCTS[productId] || {};

        merged.push({
          id: productId,
          product: productId,
          name: item.name || productInfo.name || productId,
          size: item.size || "",
          color: item.color || "",
          colorName: item.colorName || "",
          quantity: Number(item.quantity) || 1,
          price: Number(item.price) || productInfo.price || 0,
          image: item.image || productInfo.image || ""
        });
      });
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  }

  migrate();

  window.RosepinaCart = {
    key: STORAGE_KEY,
    get: getCart,
    save: saveCart
  };
})();
