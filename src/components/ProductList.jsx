import useCartStore from "../store/useCartStore";

const products = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Headphones", price: 150 },
    { id: 3, name: "Keyboard", price: 100 },
];

export default function ProductList() {
    const addToCart = useCartStore((state) => state.addToCart);
    
    return (
    <div>
        <h2>Products</h2>
        {products.map((p) => (
            <div key={p.id} style={{ borderBottom: "1px solid #ccc", margin: "10px 0" }}>
            <p>{p.name} — ${p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
        ))}
    </div>
    );
}
