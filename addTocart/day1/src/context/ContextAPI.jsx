import { createContext, useContext, useState } from "react";

export let ProductStore = createContext();

export let ContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const productCart = (product) => {
    setCartItems((prev) => [...prev, { ...product, qnt: 1 }]);
  };

  const increment = (id) => {
    let product = cartItems.find((elem) => elem.id == id);
    product.qnt += 1;
    setCartItems([...cartItems]);
  };

  const decrement = (id) => {
    let product = cartItems.find((elem) => elem.id == id);
    if (product.qnt > 1) {
      product.qnt = product.qnt - 1;
      setCartItems([...cartItems]);
    } else {
      let updateProducts = cartItems.filter((elem) => elem.id !== id);
      setCartItems(updateProducts);
    }
  };

  return (
    <ProductStore.Provider
      value={{ cartItems, setCartItems, productCart, increment, decrement }}
    >
      {children}
    </ProductStore.Provider>
  );
};

export let useProducts = () => useContext(ProductStore);
