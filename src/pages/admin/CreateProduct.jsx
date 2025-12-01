import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/api";

const CreateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: "", price: 0, countInStock: 0, description: "", category: "", image: "" });
  const [loading, setLoading] = useState(false);
  const isEditing = !!id;

  useEffect(() => {
    if (isEditing) {
      const fetchProduct = async () => {
        try {
          const { data } = await API.get(`/products/${id}`);
          setProduct(data);
        } catch (err) {
          console.error("Error fetching product for edit:", err);
        }
      }
      fetchProduct();
    }
  }, [id, isEditing]);

  const handleChange = e => setProduct({ ...product, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditing) {
        await API.put(`/products/${id}`, product);
      } else {
        await API.post("/products", product);
      }
      navigate("/admin/products");
    } catch (err) {
      console.error(`Error ${isEditing ? 'updating' : 'creating'} product:`, err);
      alert(`Failed to ${isEditing ? 'update' : 'create'} product.`);
    } finally {
      setLoading(false);
    }
  };

 
  const inputClass = "block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="flex items-center justify-center py-10 bg-gray-100 min-h-[calc(100vh-64px)]">
      <div className="w-full max-w-2xl p-8 space-y-6 bg-white rounded-xl shadow-2xl">
        
        <h2 className="text-3xl font-bold text-center text-gray-900 border-b pb-3">
          {isEditing ? "Edit Product" : "Create New Product"} 🛠️
        </h2>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          
          
          {["name", "category", "image"].map(field => (
            <div key={field}>
              <label htmlFor={field} className={labelClass}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input 
                id={field}
                type="text" 
                className={inputClass} 
                name={field} 
                value={product[field]} 
                onChange={handleChange} 
                required 
              />
            </div>
          ))}
          
          
          <div>
            <label htmlFor="description" className={labelClass}>Description</label>
            <textarea
              id="description"
              rows="3"
              className={`${inputClass} resize-none`}
              name="description"
              value={product.description}
              onChange={handleChange}
              required
            />
          </div>

         
          <div className="flex space-x-4">
           
            <div className="flex-1">
              <label htmlFor="price" className={labelClass}>Price</label>
              <input 
                id="price"
                type="number" 
                min="0"
                step="0.01"
                className={inputClass} 
                name="price" 
                value={product.price} 
                onChange={handleChange} 
                required 
              />
            </div>
            
           
            <div className="flex-1">
              <label htmlFor="countInStock" className={labelClass}>Stock</label>
              <input 
                id="countInStock"
                type="number" 
                min="0"
                className={inputClass} 
                name="countInStock" 
                value={product.countInStock} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>
          
         
          <div>
            <button 
              type="submit" 
              disabled={loading}
              className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-lg text-lg font-medium text-white transition duration-150 ease-in-out ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
              }`}
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : (
                `${isEditing ? "Update Product" : "Create Product"}`
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;