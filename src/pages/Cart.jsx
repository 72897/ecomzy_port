import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { clear } from "../redux/Slices/CartSlice";
import { Link } from "react-router-dom";
import Cartitem from "../components/Cartitem";
import { applyCode, cartTotals } from "../cart";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const totals = cartTotals(cart);
  const [code, setCode] = useState("");
  // Checked again on every change, so a code stops working when the cart gets too small
  const discount = code ? applyCode(code, totals.goods) : null;
  const toPay = totals.total - (discount?.amount ?? 0);

  const checkout = () => {
    dispatch(clear());
    toast.success("Demo order placed. No payment was taken.");
  };

  return (
    <div>
      {cart.length > 0 ? (
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-center">
          <div className="w-full md:w-[60%] flex flex-col p-2">
            {cart.map((item, index) => {
              return <Cartitem key={item.id} item={item} itemIndex={index} />;
            })}
          </div>

          <div className="w-full md:w-[40%] mt-5  flex flex-col">
            <div className="flex flex-col p-5 gap-5 my-14  h-full justify-between">
              <div className="flex flex-col gap-5 ">
                <div className="font-semibold text-xl text-green-800 ">
                  Your Cart
                </div>
                <div className="font-semibold text-5xl text-green-700  -mt-5">
                  Summary
                </div>
                <p className="text-xl">
                  <span className="text-gray-700 font-semibold text-xl">
                    Total Items: {totals.items}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col">
              <p className="text-gray-700">Goods: ${totals.goods.toFixed(2)}</p>
              <p className="text-gray-700">Delivery: {totals.delivery ? `$${totals.delivery.toFixed(2)}` : "free"}</p>
              {totals.missing > 0 && <p className="text-green-800">Add ${totals.missing.toFixed(2)} more for free delivery.</p>}
              <p className="text-xl font-bold">
                <span className="text-gray-700 font-semibold">
                  Total Amount:
                </span>{" "}
                ${toPay.toFixed(2)}
              </p>
              <form
                className="mt-3 flex flex-wrap gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  setCode(new FormData(event.currentTarget).get("code").trim());
                }}
              >
                <input name="code" aria-label="Discount code" placeholder="Try WELCOME10" className="border border-gray-400 rounded-md p-2 grow" />
                <button className="border-2 border-gray-700 rounded-md px-4">Apply</button>
              </form>
              {discount && (
                <p role="status" className={discount.error ? "text-red-700" : "text-green-800"}>
                  {discount.error ?? `${discount.code}: $${discount.amount.toFixed(2)} off`}
                </p>
              )}
              <button
                onClick={checkout}
                className="bg-green-700 hover:bg-purple-50 rounded-lg text-white transition duration-300 ease-linear mt-5 border-2 border-green-600 font-bold hover:text-green-700 p-3 text-xl">
                CheckOut Now
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[80vh] flex flex-col items-center justify-center">
          <h1 className="text-gray-700 font-semibold text-xl mb-2">
            Your cart is empty!
          </h1>
          <Link to={"/"}>
            <button className="uppercase bg-green-600 hover:bg-purple-50 rounded-lg text-white transition duration-300 ease-linear mt-5 border-2 border-green-600 font-semibold hover:text-green-700 p-3 px-10 tracking-wider">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
