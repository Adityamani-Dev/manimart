import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cart.length}
        showCart={showCart}
        setShowCart={setShowCart}
      />

      <Hero />

      <div id="products">
        <ProductCard
          searchTerm={searchTerm}
          cart={cart}
          setCart={setCart}
        />
      </div>

      {showCart && (
        <>
          <div
            className="overlay"
            onClick={() => setShowCart(false)}
          ></div>

          <Cart
  cart={cart}
  setCart={setCart}
  setShowCart={setShowCart}
/>
        </>
      )}
    </>
  );
}

export default App;