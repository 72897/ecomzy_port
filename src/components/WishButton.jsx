import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleWish } from "../redux/Slices/WishSlice";

const WishButton = ({ product }) => {
  const wished = useSelector((state) => state.wishlist.includes(product.id));
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(toggleWish(product.id))}
      aria-pressed={wished}
      aria-label={wished ? `Remove ${product.title} from the wishlist` : `Add ${product.title} to the wishlist`}
      className={`text-2xl leading-none ${wished ? "text-red-600" : "text-gray-500"}`}
    >
      {wished ? "\u2665" : "\u2661"}
    </button>
  );
};

export default WishButton;
