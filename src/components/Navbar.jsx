import "./../styles/Navbar.css";

function Navbar({
  searchTerm,
  setSearchTerm,
  cartCount,
  showCart,
  setShowCart,
}) {
  const handleSearch = (e) => {
    const value = e.target.value;

    setSearchTerm(value);

    if (value.trim() !== "") {
      document
        .getElementById("products")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }
  };

  return (
    <nav>
      <div className="logo">
        🛒 <span>ManiMart</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>Categories</li>
        <li>About</li>
      </ul>

      <div className="nav-right">
        <input
          type="text"
          placeholder="Search products..."
          className="search-box"
          value={searchTerm}
          onChange={handleSearch}
        />

        <span className="icon">❤️</span>

        <span
          className="icon"
          onClick={() => setShowCart(!showCart)}
          style={{ cursor: "pointer" }}
        >
          🛒 {cartCount}
        </span>
      </div>
    </nav>
  );
}

export default Navbar;