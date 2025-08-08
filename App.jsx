import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Pages/Header";
import Footer from "./Pages/Footer";
import Content from "./Pages/Content";

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");

  // Fetch product data from API
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Header />
      <Content products={products} category={category} setCategory={setCategory} />
      <Footer />
    </div>
  );
}

export default App;
