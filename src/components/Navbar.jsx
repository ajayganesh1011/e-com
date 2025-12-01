import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  }

  
  return (
    <nav className="bg-gray-900 shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
        
          <div className="flex-shrink-0">
            <Link className="text-xl font-bold text-indigo-400 hover:text-indigo-300 transition duration-150 ease-in-out" to="/">
              Raynott E-com
            </Link>
          </div>
          
         
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              
            
              <Link 
                className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out" 
                to="/cart"
              >
                Cart
              </Link>

              {user ? (
                <>
                
                  <span className="text-indigo-300 px-3 py-2 text-sm font-medium">
                    Hello, {user.name}
                  </span>
                  
                 
                  <button 
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium shadow-md transition duration-150 ease-in-out" 
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                
                  <Link 
                    className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out" 
                    to="/login"
                  >
                    Login
                  </Link>
                  
               
                  <Link 
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-md text-sm font-medium shadow-md transition duration-150 ease-in-out" 
                    to="/register"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
          
         
          <div className="-mr-2 flex md:hidden">
           
           
            <span className="text-gray-300 md:hidden">Menu</span>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;