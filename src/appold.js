import "./App.css";
import { supabase } from "./supabaseClient.js";
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    let { data: products, error } = await supabase.from("products").select("*");
    if (error) {
      console.error("Error fetching products:", error);
    } else {
      setProducts(products);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);
  return (
    <>
      <h1>Products</h1>
      <ul>
        {products.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
