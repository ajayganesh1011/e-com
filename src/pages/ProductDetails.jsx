import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true); // Added loading state
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
      } catch(err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    
    if (qty < 1 || !product._id) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemIndex = cart.findIndex(item => item._id === product._id);
    
   
    const itemToAdd = {
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image, 
      quantity: qty 
    };

    if(itemIndex >= 0) {
     
      cart[itemIndex].quantity += qty;
    } else {
     
      cart.push(itemToAdd);
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-medium text-indigo-600">Loading Product Details...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-2xl rounded-lg overflow-hidden">
        
        <div className="md:flex">
          
         
          <div className="md:w-1/2 p-4 md:p-8 bg-gray-50 flex items-center justify-center">
            <img 
              src={product.image} 
              className="w-full max-h-[500px] object-contain rounded-lg shadow-xl" 
              alt={product.name} 
            />
          </div>
          
          
          <div className="md:w-1/2 p-6 md:p-10 space-y-6">
            
            
            <h1 className="text-4xl font-extrabold text-gray-900 leading-tight border-b pb-3">
              {product.name}
            </h1>
            <p className="text-gray-600 text-lg">
              {product.description}
            </p>
            
            
            <h2 className="text-5xl font-extrabold text-indigo-600">
              ${Number(product.price).toFixed(2)}
            </h2>
            
            
            <div className="flex items-center space-x-4 border-t pt-6">
              
              
              <div className="flex flex-col">
                <label htmlFor="qty-select" className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity:
                </label>
                <input 
                  id="qty-select"
                  type="number" 
                  min="1" 
                  value={qty} 
                  onChange={e => setQty(Math.max(1, Number(e.target.value)))} // Ensure qty is never less than 1
                  className="w-24 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-base text-center" 
                />
              </div>
              
            
              <button 
                className="flex-grow flex items-center justify-center h-12 px-6 border border-transparent rounded-md shadow-lg text-lg font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition duration-150 ease-in-out" 
                onClick={handleAddToCart}
                disabled={qty < 1}
              >
                Add to Cart
              </button>
            </div>
            
           
            <p className="text-sm text-green-500 pt-2">In Stock - Ready to ship</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;