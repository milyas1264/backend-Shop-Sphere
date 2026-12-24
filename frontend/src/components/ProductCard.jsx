import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>{product.category}</p>
        <p>⭐ {product.rating} / 5</p>

        <h4>Rs. {product.price}</h4>
        <h4>ID. {product.id}</h4>

        <button onClick={() => onAddToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
