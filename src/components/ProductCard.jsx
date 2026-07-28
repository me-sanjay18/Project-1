import { useCart } from "../context/CartContext.jsx";

function ProductCard({ product }) {
  const { dispatch } = useCart();

  function addToCart() {
    dispatch({
      type: "ADD",
      product: product,
    });
  }

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
