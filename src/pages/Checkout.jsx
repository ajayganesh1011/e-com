import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
   
    if (!user) {
      navigate("/login");
    } else if (cart.length === 0) {
      
      navigate("/cart");
    }
  }, [user, navigate]);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handlePlaceOrder = async () => {
    if (cart.length === 0 || !user) return; 

    setLoading(true);
    try {
      await API.post("/orders", {
        user: user._id,
        orderItems: cart.map(item => ({
          productId: item._id, 
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalPrice: total,
      });
      localStorage.removeItem("cart");
      navigate("/order-success"); 
    } catch (err) {
      console.error("Order placement failed:", err);
      
    }
    setLoading(false);
  };

 
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
        Finalize Your Order 🛒
      </h2>
      
      <div className="bg-white shadow-2xl rounded-xl overflow-hidden md:grid md:grid-cols-2">
        
       
        <div className="p-6 md:p-8 border-r border-gray-100">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
            Order Summary
          </h3>
          
          <div className="space-y-3 mb-6">
            {cart.map(item => (
              <div key={item._id} className="flex justify-between items-center text-gray-600">
                <span className="truncate pr-2">{item.name} <span className="text-sm text-gray-400">({item.quantity}x)</span></span>
                <span className="font-medium text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

         
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between items-center text-xl font-semibold text-gray-800">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between items-center text-sm text-gray-500 mt-1">
              <span>Shipping:</span>
              <span>$5.00</span>
            </div>
            <div className="flex justify-between items-center text-3xl font-extrabold text-indigo-600 mt-4 pt-4 border-t border-indigo-200">
              <span>Total:</span>
              <span>${(total + 5).toFixed(2)}</span>
            </div>
          </div>
        </div>
        
       
        <div className="p-6 md:p-8 bg-indigo-50/50 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-semibold text-indigo-700 mb-4 border-b border-indigo-200 pb-2">
              Payment & Review
            </h3>
            
           
            <p className="mb-4 text-gray-700">
                Placing order for: <span className="font-bold">{user?.name || 'Guest'}</span>
            </p>
            
           
            <div className="bg-white p-4 rounded-lg shadow-inner mb-6">
                <p className="font-medium text-gray-800">Payment Method Selected:</p>
                <p className="text-sm text-gray-500">Visa ending in **** 4242</p>
            </div>
            
           
            <div className="flex items-start text-sm text-green-700 p-3 bg-green-100 rounded-lg">
                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                Your transaction is secured with SSL encryption.
            </div>
          </div>
          
          
          <button
            className={`w-full py-4 mt-6 text-xl font-bold rounded-lg shadow-lg transition duration-150 ease-in-out ${
              loading || cart.length === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white focus:outline-none focus:ring-4 focus:ring-green-300"
            }`}
            onClick={handlePlaceOrder}
            disabled={loading || cart.length === 0}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Placing Order...
              </span>
            ) : (
              "Confirm & Place Order"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;