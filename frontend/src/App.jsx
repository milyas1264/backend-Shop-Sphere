// import Navbar from "./components/Navbar";

// function App() {
//   return (
//     <div>
//       <Navbar />

//       <h1>Welcome to ShopSphere</h1>
//       <p>Our MERN Stack E-Commerce Project</p>
//     </div>
//   );
// }

// export default App;

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductCard from "./components/ProductCard";

import products from "./data/products";

import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <Hero />

      <Categories />

      <section className="products-section">
        <h2>Featured Products</h2>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
