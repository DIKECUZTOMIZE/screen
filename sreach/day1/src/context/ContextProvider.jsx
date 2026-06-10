import { createContext, useState } from "react";

export let MyStore = createContext();

export const ContextProvider = ({ children }) => {
  const [filterItem, setFilterItem] = useState(
    {
      search: "",
      price: 0,
    },
  );
 

  return (
    <MyStore.Provider value={{ setFilterItem, filterItem }}>
      {children}
    </MyStore.Provider>
  );
};
