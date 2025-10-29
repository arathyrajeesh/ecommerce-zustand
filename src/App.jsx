import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <div style={{ display: "flex", gap: "40px", padding: "20px" }}>
      <ProductList />
      <Cart />
    </div>
  );
}
