import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";
import Card from "../../components/Card/Card";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } =
    useContext(CartContext);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="cart-container w-full min-h-screen bg-gray-50 px-4 md:px-12 py-10">
      <h2 className="text-2xl md:text-3xl font-semibold text-center text-gray-800 mb-8">
        Your Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          Your cart is empty 🛒
        </p>
      ) : (
        <>
          {/*  Cart Items */}
          <div className="cart-items flex flex-col gap-6 md:gap-8 max-w-4xl mx-auto">
            {cart.map((item) => (
              <Card
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between bg-white rounded-2xl shadow-md p-4 md:p-6 transition-transform hover:scale-[1.01]"
              >
                
                <div className="flex items-center justify-center w-full md:w-1/4 mb-4 md:mb-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-32 h-32 object-contain rounded-lg"
                  />
                </div>

               
                <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-2/4 gap-2">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-red-700 font-medium text-base">
                    Price: ${item.price}
                  </p>
                  <h1 className="text-xl font-bold text-green-600 mt-1">
                    Total: ${(item.price * item.quantity).toFixed(2)}
                  </h1>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-1/4">
                  <div className="flex items-center justify-center gap-4">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-200 hover:bg-gray-300 text-lg font-bold w-8 h-8 rounded-md cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-lg font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-200 hover:bg-gray-300 text-lg font-bold w-8 h-8 rounded-md cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-red-600 hover:underline mt-1 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </Card>
            ))}
          </div>

          
          <div className="max-w-4xl mx-auto mt-10 bg-white shadow-md rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
                Grand Total:
              </h2>
              <h2 className="text-2xl md:text-3xl font-bold text-green-700">
                ${total.toFixed(2)}
              </h2>
            </div>

            
            <button
              onClick={() => navigate("/checkout")}
              className="bg-red-700 text-white font-semibold px-6 py-2 rounded-lg hover:bg-red-600 active:bg-red-500 transition-all duration-200 shadow-md cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
