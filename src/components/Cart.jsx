import useCartStore from "../store/useCartStore";

export default function Cart() {
    const { cart, removeFromCart, clearCart, totalItems, totalPrice } = useCartStore();

    if (cart.length === 0) return <p>Cart is empty</p>;

    return (
        <div>
        <h2>Cart</h2>
        {cart.map((item) => (
            <div key={item.id} style={{ margin: "10px 0" }}>
            <p>
                {item.name} x {item.quantity} — ${item.price * item.quantity}
            </p>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
        ))}
        <hr />
        <p>Total Items: {totalItems()}</p>
        <p>Total Price: ${totalPrice()}</p>
        <button onClick={clearCart}>Clear Cart</button>
        </div>
    );
}
