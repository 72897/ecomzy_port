import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CartButton from "../components/CartButton";
import Rating from "../components/Rating";
import WishButton from "../components/WishButton";
import Spinner from "../components/Spinner";
import { loadProducts, rememberSeen } from "../shop";

const SmallList = ({ title, products }) =>
  products.length > 0 && (
    <section className="mt-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {products.map((item) => (
          <Link key={item.id} to={`/product/${item.id}`} className="border rounded-lg p-3">
            <img src={item.image} alt="" loading="lazy" className="h-28 w-full object-contain" />
            <span className="block mt-2 text-sm line-clamp-2">{item.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );

const ProductPage = () => {
  const { id } = useParams();
  const [products, setProducts] = useState(null);
  const [seen, setSeen] = useState([]);

  useEffect(() => {
    if (products?.some((item) => String(item.id) === id)) setSeen(rememberSeen(Number(id)));
  }, [products, id]);

  useEffect(() => {
    let active = true;
    loadProducts().then((result) => active && setProducts(result.products));
    return () => {
      active = false;
    };
  }, []);

  if (!products) return <Spinner />;
  const product = products.find((item) => String(item.id) === id);
  if (!product)
    return <main className="py-24 text-center">This product does not exist. <Link to="/" className="underline">See all products</Link></main>;

  const similar = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <main className="max-w-5xl mx-auto p-4">
      <Link to="/" className="underline">All products</Link>
      <div className="grid md:grid-cols-2 gap-10 my-8">
        <img src={product.image} alt={product.title} className="w-full max-h-[420px] object-contain" />
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <Rating rating={product.rating} />
          <p>{product.description}</p>
          <p className="text-2xl font-semibold text-green-700">${product.price.toFixed(2)}</p>
          <div className="flex items-center gap-4">
            <CartButton product={product} />
            <WishButton product={product} />
          </div>
        </div>
      </div>
      <SmallList title="Similar products" products={similar} />
      <SmallList title="You looked at" products={seen.map((other) => products.find((item) => item.id === other)).filter(Boolean).slice(0, 4)} />
    </main>
  );
};

export default ProductPage;
