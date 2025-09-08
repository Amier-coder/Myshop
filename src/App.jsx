import { useState, useEffect } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Orders from "./components/Orders";
import products from "./data/products";
import Footer from "./components/Footer";

export default function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("orders")) || []);
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("orders", JSON.stringify(orders)), [orders]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      return exists
        ? prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p))
        : [...prev, { ...product, qty: 1 }];
    });
  };

  const placeOrder = (details) => {
    setOrders([...orders, { id: Date.now(), items: cart, details }]);
    setCart([]);
    setShowCheckout(false);
  };

  return (
    <>
    <div className="min-h-screen bg-gray-100">
      <Header cartCount={cart.length} onCheckout={() => setShowCheckout(true)} />
      <main className="p-4 grid gap-6">
        <ProductList products={products} addToCart={addToCart} />
        <Orders orders={orders} />
      </main>
      <Cart cart={cart} setCart={setCart} />
      {showCheckout && <Checkout onPlaceOrder={placeOrder} onClose={() => setShowCheckout(false)} />}
    </div>
    <Footer />
    </>
  );
}
