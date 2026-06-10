/* eslint-disable no-unused-vars */
import axios from "axios";

export let fetchProductAPI = async ({ pageParam = 1 }) => {
  console.log("app rendering...");

  try {
    // pagination:
    let limit = 40;
    let skip = (pageParam - 1) * limit;

    // let res =await axios.get('https://dummyjson.com/products');

    // api ki under query pass kar sakti hei->path se ko i data fetch karna
    // iski kusbhi de sakti hei
    let res = await axios.get(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
    );
    return res.data;
  } catch (error) {
    console.log("products api fetch...", error);
  }
};
