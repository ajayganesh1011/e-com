import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null); // State to display custom error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const { data } = await API.post("/auth/register", { name, email, password });
      login(data);
      navigate("/");
    } catch(err) {
      console.error(err);
      
      const errorMessage = err.response && err.response.data && err.response.data.message
        ? err.response.data.message
        : "Registration failed. Please check your network or try again.";
        
      setError(errorMessage);
    }
  };

  
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg p-8 space-y-8 bg-white rounded-xl shadow-2xl">
        
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Create Your Raynott Account
        </h2>
        
       
        {error && (
          <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          
          
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input 
              id="name"
              name="name"
              type="text" 
              autoComplete="name"
              className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
          </div>
          
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input 
              id="email"
              name="email"
              type="email" 
              autoComplete="email"
              className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
          
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Choose a Password
            </label>
            <input 
              id="password"
              name="password"
              type="password" 
              autoComplete="new-password"
              className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
            
            <p className="mt-2 text-xs text-gray-500">
                Password must be at least 8 characters long.
            </p>
          </div>

         
          <div>
            <button 
              type="submit" 
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-lg text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
            >
              Get Started
            </button>
          </div>
        </form>

       
        <div className="text-center">
            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                Already have an account? Sign In here.
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;