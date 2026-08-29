import React from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";

const CartButton = ({ product }) => {
  const inCart = useSelector((state) => state.cart.some((item) => item.id === product.id));
  const dispatch = useDispatch();

  function toggle() {
    dispatch(inCart ? remove(product.id) : add(product));
    toast.success(inCart ? "Item removed from the Cart" : "Item added to the Cart");
  }

  return (
    <button
      onClick={toggle}
      className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white transition duration-300 ease-in"
    >
      {inCart ? "Remove Item" : "Add to Cart"}
    </button>
  );
};

export default CartButton;
