export default function Cart({ cart, setCart }) {
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCart(cart.filter((p) => p.id !== id));
    } else {
      setCart(cart.map((p) => (p.id === id ? { ...p, qty } : p)));
    }
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  return (
    <aside className="fixed right-4 bottom-4 bg-white shadow-lg rounded-lg p-4 w-64">
      <h3 className="font-bold mb-2">Cart</h3>
      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          <ul className="space-y-2">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between items-center">
                <span>{item.name}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2">-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2">+</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-semibold">Total: ${total.toFixed(2)}</p>
        </>
      )}
    </aside>
  );
}
