import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(cart.length === 0){
      alert('Your cart is empty');
      return
    }
    clearCart()
    navigate("/");
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col md:flex-row items-start justify-center gap-8 py-10 px-4 md:px-10">
      
      {/* 🧾 Order Summary */}
      <div className="w-full md:w-1/3 bg-white shadow-lg rounded-2xl p-6 md:p-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
          Order Summary
        </h2>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty 🛒</p>
        ) : (
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-14 object-contain rounded-md"
                  />
                  <div>
                    <p className="font-medium text-gray-800 text-sm md:text-base">
                      {item.title}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-red-700 text-sm md:text-base">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}

            {/* Grand Total */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t">
              <h3 className="text-lg font-semibold text-gray-800">Grand Total</h3>
              <span className="text-lg font-bold text-green-700">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 🧍‍♂️ Checkout Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full md:w-2/3 bg-white shadow-lg rounded-2xl p-6 md:p-8 space-y-5"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Checkout
        </h2>

        {/* Name */}
        <div className="flex flex-col">
          <label htmlFor="name" className="text-gray-700 mb-1 font-medium">
            Full Name
          </label>
          <input
            required
            id="name"
            type="text"
            placeholder="Enter your full name"
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label htmlFor="email" className="text-gray-700 mb-1 font-medium">
            Email Address
          </label>
          <input
            required
            id="email"
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        {/* Address */}
        <div className="flex flex-col">
          <label htmlFor="address" className="text-gray-700 mb-1 font-medium">
            Address
          </label>
          <input
            required
            id="address"
            type="text"
            placeholder="Enter your address"
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        {/* City & Zip */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex flex-col flex-1">
            <label htmlFor="city" className="text-gray-700 mb-1 font-medium">
              City
            </label>
            <input
              required
              id="city"
              type="text"
              placeholder="City name"
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div className="flex flex-col flex-1">
            <label htmlFor="zip" className="text-gray-700 mb-1 font-medium">
              ZIP Code
            </label>
            <input
              required
              id="zip"
              type="text"
              placeholder="ZIP code"
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-red-700 text-white py-2 rounded-md font-semibold hover:bg-red-600 active:bg-red-500 transition-all duration-200"
        >
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;
