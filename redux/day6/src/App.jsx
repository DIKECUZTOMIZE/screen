/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
// https://chatgpt.com/s/t_69e82b084bb4819194eb1cb34e0a678c
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchProductAPI } from "./api/productsAPI";
import ProductCard from "./components/ProductCard";
const App = () => {
  console.log("app rendering...");

  //  let queryClient= useQueryClient();

  // tanstack query:ek Caching away of doing  api call and data fetch ,
  // bhut bara package of npm -> iski under bhut kush hota hei(router ,query,navbar,)
  // osmehse ham ek sota sa part use kar raha hei ju react query alternative tanstack -useQuery
  // step keliye:
  // 1-queryclient  create
  // 2-client keliye provider sahiye  main ko wrap karna hei kiuki is main ki under jitna
  // api call hua data sbka catch ya moniter kar skta hei  (jo  query client create kia woh monitar kar skta hei ya save )

  //***fetchProductAPI- jo ham api call kia  is function ki under woh idhar call  karnse proms milega(pending ,fulfill,reject)
  // promise keliye ham useQuery use kia jo ham isaka data tensStake query ki under caching
  // karke rakh deta hu  , woh khud se handal karlega api full details

  // let { data, isLoading } = useQuery({

  // iye he method loading ka pagination jo tokoro meh  data
  let { data, isLoading, hasNextPage, fetchNextPage } = useInfiniteQuery({
    queryKey: ["products"],
    queryFn: fetchProductAPI,

    // jaha api call kia iski under isko page ki hisap se prams lena hei ->let's go
    getNextPageParam: (lastPage, page) => {
      let total = lastPage.total;
      console.log(total);
      let load = page.length * 20;

      console.log(lastPage);

      if (load >= total) return undefined;
      return page.length + 1;
    },
  });
  console.log(data);

  // ek tenStake ki under ek  feature hei jo  data jab tak nhi ati tab tak loading state hoga
  // khud handal karega tenStack query
  // if(isLoading) return <p>Loading....</p>
  if (isLoading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "60vh",
          flexDirection: "column",
        }}
      >
        {/* Spinner */}
        <div
          style={{
            width: "50px",
            height: "50px",
            border: "5px solid #eee",
            borderTop: "5px solid #007bff",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        />

        <p style={{ marginTop: "10px", fontSize: "16px" }}>
          Loading products...
        </p>

        <style>
          {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
        </style>
      </div>
    );

  //or ek method hei loading state ka jo useQuery se milta hei  ->jo bar bar page scroll karnse
  // jab tak data nhi ati hei tab tak dekhai dega loading
  console.log(data);
  return (
    <div className="flex flex-wrap  flex-col gp-5 justify-center">
      {data.pages.map((page) =>
        page.products.map((elem) => {
          return <p>{elem.title}</p>;
        }),
      )}
      {hasNextPage ? (
        <button
          onClick={fetchNextPage}
          className="bg-blue-700 p-10 w-50 text-white"
        >
          more
        </button>
      ) : null}
      {/* {data?.products?.map((elem) => {
        return <ProductCard key={elem.id} product={elem} />;
      })} */}
    </div>
  );
};

export default App;
