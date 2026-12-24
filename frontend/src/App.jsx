import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import { useState } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  // Product cart mein add karna
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      // Check karein product pehle se cart mein hai?
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        // Agar product pehle se hai to quantity increase karein
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      // Naya product cart mein add karein
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Quantity kam karna
  const handleDecrease = (productId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // Product ko completely remove karna
  const handleRemove = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Cart mein total products ki quantity
  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div>
      <Navbar cartCount={totalCartItems} />
      <Hero />
      <Categories />

      <section className="products-section">
        <h2>Featured Products</h2>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Shopping Cart */}

      <section className="cart-section">
        <h2>Shopping Cart</h2>
        <p className="cart-subtitle">Review your selected products</p>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty!</h3>
            <p>Add some products to get started.</p>
          </div>
        ) : (
          <div className="cart-container">
            {/* Cart Products */}
            <div className="cart-items">
              {cart.map((product) => (
                <div className="cart-item" key={product.id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cart-image"
                  />

                  <div className="cart-info">
                    <h3>{product.name}</h3>
                    <p>{product.category}</p>
                    <strong>Rs. {product.price.toLocaleString()}</strong>
                  </div>

                  <div className="cart-actions">
                    <div className="quantity-control">
                      <button onClick={() => handleDecrease(product.id)}>
                        -
                      </button>

                      <span>{product.quantity}</span>

                      <button onClick={() => handleAddToCart(product)}>
                        +
                      </button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(product.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="cart-subtotal">
                    <span>Subtotal</span>
                    <strong>
                      Rs. {(product.price * product.quantity).toLocaleString()}
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Total Items</span>
                <strong>
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </strong>
              </div>

              <div className="summary-row total-row">
                <span>Total Price</span>
                <strong>
                  Rs.{" "}
                  {cart
                    .reduce(
                      (total, item) => total + item.price * item.quantity,
                      0,
                    )
                    .toLocaleString()}
                </strong>
              </div>

              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
