import React, { useState, useEffect } from "react";
import API from "../../api/api";


const getStatusClasses = (status) => {
  switch (status) {
    case 'Delivered':
      return 'bg-green-100 text-green-800';
    case 'Shipped':
      return 'bg-blue-100 text-blue-800';
    case 'Cancelled':
      return 'bg-red-100 text-red-800';
    case 'Processing':
    default:
      return 'bg-yellow-100 text-yellow-800';
  }
};

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/orders");
     
      setOrders(data); 
    } catch(err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    
    setOrders(orders.map(order => order._id === id ? { ...order, status: newStatus } : order));

    try {
      await API.put(`/orders/${id}`, { status: newStatus });
     
    } catch(err) {
      console.error("Error updating order status:", err);
      alert("Failed to update order status. Please refresh.");
      fetchOrders();
    }
  };

  
  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      
      <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">
        Manage Customer Orders 🚚
      </h2>
      
      {loading && (
        <div className="text-center py-10 text-xl text-indigo-600">Loading order history...</div>
      )}

      {!loading && orders.length === 0 && (
        <div className="text-center py-20 bg-white shadow sm:rounded-lg">
            <p className="text-xl text-gray-500">No active orders found.</p>
        </div>
      )}

      {!loading && orders.length > 0 && (
        <div className="shadow overflow-x-auto border-b border-gray-200 sm:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            
           
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items Summary</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Update</th>
              </tr>
            </thead>
            
          
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map(order => (
                <tr key={order._id} className="hover:bg-gray-50 transition duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500 max-w-[100px] truncate">{order._id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-indigo-600">${Number(order.totalPrice).toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-sm truncate">{order.orderItems.map(i => `${i.name} (${i.quantity || 1}x)`).join(", ")}</td>
                  
                 
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClasses(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  
                 
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <select 
                      className="block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm py-1.5 transition duration-150" 
                      value={order.status} 
                      onChange={e => handleStatusChange(order._id, e.target.value)}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageOrders;