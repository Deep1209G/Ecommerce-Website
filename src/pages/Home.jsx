import { products } from "../data/products";

function Home() {
  return (
    <div>
      <h1>Welcome to My Store 🛒</h1>

      <h2>Products</h2>

      <div>
        {products.map((item) => (
          <div key={item.id}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;