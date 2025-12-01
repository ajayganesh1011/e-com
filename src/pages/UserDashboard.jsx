import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Cart from "../components/Cart";

const UserDashboard = () => {

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("userToken")) || null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    setLoading(true);
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("Error fetching products:", err))
      .finally(() => setLoading(false));
  }, []);


  const addToCart = (product) => {
    const exist = cart.find(item => item._id === product._id);
    if (exist) {
      setCart(cart.map(item => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item._id !== id));

  const checkout = () => {
    alert("Checkout successful! Total: $" + cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2));
    setCart([]);
  };


  const filteredProducts = products
    .filter(prod => prod.name.toLowerCase().includes(search.toLowerCase()))
    .filter(prod => categoryFilter ? prod.category === categoryFilter : true)
    .sort((a, b) => sortOrder === "low" ? a.price - b.price : sortOrder === "high" ? b.price - a.price : 0);


  const categories = [...new Set(products.map(p => p.category))];


  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar user={user} setUser={setUser} />

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 md:flex md:space-x-8">


        <div className="md:flex-grow md:w-2/3">

          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Product Catalog</h1>


          <div className="flex flex-wrap items-center mb-6 gap-3">


            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />


            <select
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 bg-white rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            >
              <option value="">All Categories</option>
              {categories.map((cat, i) => <option key={i} value={cat}>{cat}</option>)}
            </select>


            <select
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-4 py-2 border border-gray-300 bg-white rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
            >
              <option value="">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>


          {loading ? (
            <div className="text-center py-10 text-xl text-indigo-600">Loading Products...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-10 text-xl text-gray-500">No products match your criteria.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(prod => (

                <ProductCard key={prod._id} product={prod} addToCart={addToCart} />
              ))}
            </div>
          )}
        </div>


        <div className="md:w-1/3 mt-8 md:mt-0">

          <Cart cartItems={cart} removeFromCart={removeFromCart} checkout={checkout} />
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;