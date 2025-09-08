import { useState } from "react";

export default function Checkout({ onPlaceOrder, onClose }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");

  const handleSubmit = () => {
    if (!name || !address || !card) return alert("Please fill all fields");
    onPlaceOrder({ name, address, card });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h2 className="text-lg font-bold mb-4">Checkout</h2>
        <input className="border p-2 w-full mb-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="border p-2 w-full mb-2" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
        <input className="border p-2 w-full mb-2" placeholder="Card Number" value={card} onChange={(e) => setCard(e.target.value)} />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">Place Order</button>
        </div>
      </div>
    </div>
  );
}
