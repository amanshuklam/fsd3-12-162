
import React, { useEffect, useState } from "react";
import axios from "axios";
import Product from "./components/product";

function App() {
  const [product, setProducts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("https://dummyjson.com/products");
      setProducts(response.data.products);
    };

    fetchData();
  }, []);
  return (
   <>
   <Product product={product}/>
   </>

  )
}

export default App;