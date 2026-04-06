import { AiFillDelete } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { add, decrease, remove, restore } from "../redux/Slices/CartSlice";
import { toast } from "react-hot-toast";

const CartItem = ({ item, itemIndex }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast((t) => (
      <span>
        Item removed{" "}
        <button
          className="underline font-semibold"
          onClick={() => {
            dispatch(restore({ item, index: itemIndex }));
            toast.dismiss(t.id);
          }}
        >
          Undo
        </button>
      </span>
    ));
  };

  return (
    <div className="flex items-center p-2 md:p-5 justify-between   mt-2 mb-2 md:mx-5 ">
      <div className="flex flex-col md:flex-row p-0 md:p-3 gap-5 items-center">
        <div className="w-[30%]">
          <img className="object-cover " src={item.image} alt={item.title} />
        </div>
        <div className="md:ml-10 self-start space-y-5 w-full md:w-[70%]">
          <h1 className="text-xl text-slate-700 font-semibold">{item.title}</h1>
          <h1 className="text-base text-slate-700 font-medium">
            {item.description}
          </h1>
          <div className="flex items-center justify-between">
            <p className="font-bold text-lg text-green-600">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <div className="flex items-center gap-3 font-semibold text-slate-700">
              <button
                aria-label="Decrease quantity"
                disabled={item.quantity === 1}
                onClick={() => dispatch(decrease(item.id))}
                className="w-8 h-8 rounded-full border-2 disabled:opacity-40"
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => dispatch(add(item))}
                className="w-8 h-8 rounded-full border-2"
              >
                +
              </button>
            </div>
            <button
              aria-label={`Remove ${item.title}`}
              className="text-red-800 bg-red-200 hover:bg-red-400 cursor-pointer rounded-full p-3 mr-3"
              onClick={removeFromCart}
            >
              <AiFillDelete />
            </button>
          </div>
        </div>
      </div>
      <div className="w-full h-1  "></div>
    </div>
  );
};

export default CartItem;
