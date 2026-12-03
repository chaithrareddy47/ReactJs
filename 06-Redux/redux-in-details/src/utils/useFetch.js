import { useEffect, useState } from "react"


const useFetch = () => {
    const [allProducts, setAllProducts] = useState([])
    
     useEffect(() => {
       const fetchDummyData = async () => {
         const data = await fetch(
           "https://dummyjson.com/products?utm_source=chatgpt.com",
         );
         const response = await data.json();
          //  console.log(response.products);
           const products = response.products
           setAllProducts(products)
         };
         
       fetchDummyData();
     }, []);
    
    
    
    return allProducts;
}

export default useFetch
