// PRODUCT CARD COMPONENT
function ProductCard(props) {
  return (
    <div className="product-card">
      <img src={props.img} alt={props.name} />

      <div className="product-info">
        <h3>{props.name}</h3>
        <p className="price">₹{props.price}</p>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <div className="product-grid">
      <ProductCard
        name="Wireless Headphones"
        price="1999"
        img="images/product1.jpg"
      />
      <ProductCard
        name="Smart Watch"
        price="2999"
        img="images/product2.jpg"
      />
      <ProductCard
        name="Laptop"
        price="54999"
        img="images/product3.jpg"
      />
      <ProductCard
        name="Smartphone"
        price="24999"
        img="images/product4.jpg"
      />
    </div>
  );
}

// RENDER INSIDE LANDING PAGE
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
