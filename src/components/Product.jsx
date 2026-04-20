import React from "react";
import { Link } from "react-router-dom";
import CartButton from "./CartButton";
import Rating from "./Rating";
import WishButton from "./WishButton";

const Product = ({ post }) => (
  <article className="flex flex-col gap-3 p-4 rounded-xl shadow-xl hover:scale-105 transition duration-300 ease-in">
    <Link to={`/product/${post.id}`} className="flex flex-col gap-3">
      <h2 className="text-gray-700 font-semibold text-lg truncate">{post.title}</h2>
      <p className="text-gray-600 text-xs line-clamp-2">{post.description}</p>
      <img src={post.image} alt="" loading="lazy" className="h-[180px] w-full object-contain" />
    </Link>
    <div className="flex justify-between items-center">
      <Rating rating={post.rating} />
      <WishButton product={post} />
    </div>
    <div className="flex justify-between items-center mt-auto">
      <p className="text-green-700 font-semibold">${post.price.toFixed(2)}</p>
      <CartButton product={post} />
    </div>
  </article>
);

export default Product;
