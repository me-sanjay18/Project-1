import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "../components/ProductCard.jsx";

async function getProducts() {
  const response = await fetch("https://fakestoreapi.com/products");
  return response.json();
}

function Home() {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(input);
    }, 400);

    return () => clearTimeout(timer);
  }, [input]);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) {
    return <h2 className="message">Loading...</h2>;
  }

  return (
    <main className="container">
      <div className="hero">
        <h1>Nexus E-Commerce</h1>
        <p>My React Bootcamp Capstone Project</p>
      </div>

      <input
        className="search"
        placeholder="Search products..."
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />

      <div className="products">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </main>
  );
}

export default Home;
