import "./../styles/Cart.css";

function Cart({ cart, setShowCart, setCart }) {
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>🛒 Your Cart</h1>

        <button
          className="close-btn"
          onClick={() => setShowCart(false)}
        >
          ✖
        </button>
      </div>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((product) => (
            <div className="cart-item" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
                className="cart-image"
              />

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(product.id)}>
                  -
                </button>

                <span>{product.quantity}</span>

                <button onClick={() => increaseQuantity(product.id)}>
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeItem(product.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-total">
            <h2>Total: ₹{totalPrice}</h2>
          </div>
          <button
  className="clear-cart-btn"
  onClick={() => setCart([])}
>
  Clear Cart
</button>
        </>
      )}
    </div>
  );
}

export default Cart;