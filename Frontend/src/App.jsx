import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';
import OrderForm from './Components/orderForm';
import OrderTable from './Components/orderTable';
import './App.css'
  

function App() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/orders');
      setOrders(response.data);
      console.log(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };
  

  const createOrder = async (orderData) => {
    try {
      const response = await axios.post('http://localhost:4000/api/orders', orderData);
      setOrders([...orders, response.data]);
    } catch (error) {
      console.error('Error creating order:', error);
    }
  };

  const updateOrder = async (id, updatedData) => {
    try {
      const response = await axios.put(`http://localhost:4000/api/orders/${id}`, updatedData);
      setOrders(orders.map(order => order._id === id ? response.data : order));
    }
    catch (error) {
      console.error('Error updating order:', error);
    }
  }
  return (
    <>
      <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Order Management System</h1>
      <p className="text-gray-600 mb-6">Welcome to the Order Management System. Please use the navigation to manage your orders.</p> 
        <OrderForm createOrder={createOrder} />
        <OrderTable  orders={orders}  updateOrder={updateOrder}/>
      </div>

    </>
  )
}

export default App
