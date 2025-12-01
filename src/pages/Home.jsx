import React, { useEffect, useState } from "react";
import API from "../api/api";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get("https://fakestoreapi.com/products");
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false); 
      }
    }
    fetchProducts();
  }, []);

 
  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
     
      <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
        Featured Products
      </h2>
      
     
      {loading && (
        <div className="text-center py-10 text-xl text-gray-500">
          Loading amazing products...
        </div>
      )}

     
      {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map(product => (
            <div key={product._id}>
              
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}

      
      {!loading && products.length === 0 && (
        <div className="text-center py-20">
          <p className="text-2xl text-gray-500">No products found at the moment. Check back soon!</p>
        </div>
      )}
    </div>
  );
};

export default Home;