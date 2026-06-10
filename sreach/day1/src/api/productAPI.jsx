import axios from "axios";

export let productApi = async () => {
  try {
    let res = await axios.get("https://dummyjson.com/products");
    // console.log(res.data.products)
    return res.data.products;
  } catch (error) {
    console.log(error, "error network");
  }
};
