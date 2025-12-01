import React, { useState, useEffect } from "react";
import API from "../../api/api";
import { Link } from "react-router-dom";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch(err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if(window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      try {
        await API.delete(`/products/${id}`);
        
        fetchProducts(); 
      } catch(err) {
        console.error("Error deleting product:", err);
        alert("Failed to delete product.");
      }
    }
  };

  // 
  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      
      <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">
        Manage Products 📦
      </h2>
      
      
      <Link 
        to="/admin/products/create" 
        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 mb-6"
      >
        <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" /></svg>
        Add New Product
      </Link>

     
      {loading && (
        <div className="text-center py-10 text-xl text-indigo-600">Loading products list...</div>
      )}

      
      {!loading && products.length > 0 ? (
        <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
           
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4">Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">Price</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">Stock</th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-1/3">Actions</th>
              </tr>
            </thead>
            
           
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map(p => (
                <tr key={p._id} className="hover:bg-gray-50 transition duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 truncate max-w-xs">{p.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${Number(p.price).toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${p.countInStock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {p.countInStock}
                    </span>
                  </td>
                  
                  
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <Link 
                      to={`/admin/products/${p._id}`} 
                      className="text-indigo-600 hover:text-indigo-900 transition duration-150 mr-4 font-semibold"
                    >
                      Edit
                    </Link>
                    <button 
                      className="text-red-600 hover:text-red-900 transition duration-150 font-semibold" 
                      onClick={() => handleDelete(p._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : !loading && products.length === 0 ? (
        <div className="text-center py-20 bg-white shadow sm:rounded-lg">
            <p className="text-xl text-gray-500">No products found. Add a new product to get started!</p>
        </div>
      ) : null}
    </div>
  );
};

export default ManageProducts;