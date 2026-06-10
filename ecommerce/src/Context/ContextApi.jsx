import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export let MyStore = createContext();

export let ContextProvider = ({ children }) => {
  let [cartItems, setCartItems] = useState([]);
  let cartCount = cartItems.length;

  const cartHandle = (product) => {
    setCartItems((prev) => [...prev, { ...product, qnt: 1 }]);
  };

  const qntIncrementHandle = (id) => {
    let products = cartItems.find((elem) => elem.id === id);
    products.qnt = products.qnt + 1;
    setCartItems([...cartItems]);
  };

  const qntDecrementHandle = (id) => {
    let products = cartItems.find((elem) => elem.id === id);
 
 if(products.qnt>1){
     products.qnt = products.qnt - 1;
    setCartItems([...cartItems]);
 } 
 else{
    let  againUpdate=cartItems.filter(elem=>elem.id !== id);
    setCartItems(againUpdate)
 }
  };

  return (
    <MyStore.Provider
      value={{
        setCartItems,
        cartItems,
        cartCount,
        cartHandle,
        qntIncrementHandle,
        qntDecrementHandle,
      }}
    >
      {children}
    </MyStore.Provider>
  );
};
