import "./Categories.css";

function Categories() {
  // Categories ka data
  const categories = ["Electronics", "Fashion", "Shoes", "Accessories"];

  return (
    <section className="categories">
      <h2>Shop By Category</h2>

      <div className="category-list">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <h3>{category}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
