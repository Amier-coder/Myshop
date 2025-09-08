export default function Orders({ orders }) {
  return (
    <section>
      <h2 className="text-lg font-bold mb-2">Orders</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500">No orders placed yet</p>
      ) : (
        <ul className="space-y-2">
          {orders.map((o) => (
            <li key={o.id} className="bg-white shadow p-3 rounded">
              <p className="font-semibold">Order #{o.id}</p>
              <p>Name: {o.details.name}</p>
              <p>Address: {o.details.address}</p>
              <ul className="list-disc pl-5">
                {o.items.map((i) => (
                  <li key={i.id}>
                    {i.name} × {i.qty}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
