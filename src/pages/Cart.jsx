import { useCart } from "../context/CartContext.jsx";

function Cart() {
  const { cart, dispatch } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return <h2 className="message">Cart is empty</h2>;
  }

  return (
    <main className="container">
      <h1>Shopping Cart</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div>
            <h3>{item.title}</h3>
            <p>${item.price}</p>

            <select
              value={item.quantity}
              onChange={(event) =>
                dispatch({
                  type: "UPDATE",
                  id: item.id,
                  quantity: Number(event.target.value),
                })
              }
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>

            <button
              className="delete-button"
              onClick={() =>
                dispatch({
                  type: "REMOVE",
                  id: item.id,
                })
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>
    </main>
  );
}

export default Cart;
