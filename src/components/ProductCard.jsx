import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
   
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 ease-in-out h-full flex flex-col overflow-hidden">
      
      
      
      <div className="flex-shrink-0">
        <img 
          src={product.image} 
          className="w-full h-48 object-cover object-center" 
          alt={product.name} 
        />
      </div>

     
      <div className="p-4 flex flex-col flex-grow">
        
       
        <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">
          {product.name}
        </h3>
        
       
        <p className="text-xl font-bold text-indigo-600 mb-4">
          ${product.price.toFixed(2)}
        </p>
        
       
        
        <Link 
          to={`/product/${product._id}`} 
          className="mt-auto block text-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;