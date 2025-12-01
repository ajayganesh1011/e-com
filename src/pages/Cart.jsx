
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {

    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const handleRemove = (id) => {

    const updatedCart = cart.filter(item => item._id !== id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  const handleCheckout = () => navigate("/checkout");


  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);


  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">

      <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-2">
        Your Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-xl text-gray-500">Your cart is empty. Time to start shopping! 🛍️</p>
        </div>
      ) : (
        <div className="space-y-4">


          <div className="bg-white shadow-xl rounded-lg divide-y divide-gray-200">
            {cart.map(item => (
              <div key={item._id} className="flex items-center justify-between p-4 sm:p-6 transition duration-150 ease-in-out hover:bg-gray-50">


                <div className="flex items-center space-x-4">


                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">


                    <span className="sr-only">Product Image</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      Price: <span className="font-medium text-gray-700">${item.price.toFixed(2)}</span>
                      &middot; Qty: <span className="font-medium text-gray-700">{item.quantity}</span>
                    </p>
                    <p className="text-md font-bold text-indigo-600 mt-1">
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>


                <button
                  className="ml-4 flex-shrink-0 text-red-600 hover:text-red-800 font-medium transition duration-150 ease-in-out"
                  onClick={() => handleRemove(item._id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>


          <div className="bg-gray-50 p-6 rounded-lg shadow-inner mt-6">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-2xl font-bold text-gray-900">Order Total:</h4>
              <span className="text-3xl font-extrabold text-indigo-600">${total.toFixed(2)}</span>
            </div>


            <button
              className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
              onClick={handleCheckout}
            >
              Proceed to Secure Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;