import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8 text-center border-b pb-4">
        Admin Control Panel ⚙️
      </h2>
      
      <div className="space-y-4">
        
      
        <Link 
          to="/admin/products" 
          className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] border border-transparent hover:border-indigo-400"
        >
          <div className="flex items-center space-x-4">
            <div className="text-indigo-600 flex-shrink-0">
             
              <svg className="h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </div>
            <div>
              <p className="text-xl font-semibold text-gray-900">Manage Products</p>
              <p className="text-sm text-gray-500">Add, edit, and delete items in the store catalog.</p>
            </div>
          </div>
        </Link>
        
       
        <Link 
          to="/admin/orders" 
          className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] border border-transparent hover:border-indigo-400"
        >
          <div className="flex items-center space-x-4">
            <div className="text-indigo-600 flex-shrink-0">
             
              <svg className="h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            </div>
            <div>
              <p className="text-xl font-semibold text-gray-900">Manage Orders</p>
              <p className="text-sm text-gray-500">View customer orders and update their shipping status.</p>
            </div>
          </div>
        </Link>
        
      </div>
    </div>
  );
};

export default AdminDashboard