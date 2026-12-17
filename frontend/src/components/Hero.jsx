import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">Welcome to ShopSphere</p>

        <h1>
          Discover Your
          <br />
          Favorite Products
        </h1>

        <p className="hero-description">
          Explore quality products at amazing prices. Shop smarter and enjoy a
          better experience.
        </p>

        <button className="shop-btn">Shop Now</button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700"
          alt="Fashion collection"
        />
      </div>
    </section>
  );
}

export default Hero;
