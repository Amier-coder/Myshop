import ProductCard from "./ProductCard";

export default function ProductList({ products, addToCart }) {
  return (
    <section>
      <h2 className="text-lg font-bold mb-4">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </section>
  );
}
