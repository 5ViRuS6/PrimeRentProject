import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Customers = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ fullName: "", email: "", phone: "", licenseNumber: "", status: "Active" });
  const [filter, setFilter] = useState("All"); // All / Active / Blocked

  useEffect(() => {
    fetch("http://localhost:5272/api/Customers")
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.error("Error fetching customers:", err));
  }, []);

  const handleAddChange = (e) => {
    const { name, value } = e.target;
    setNewCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleAddCustomer = () => {
    fetch("http://localhost:5272/api/Customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCustomer)
    })
      .then(res => res.json())
      .then(customer => {
        setCustomers(prev => [...prev, customer]);
        setShowForm(false);
        setNewCustomer({ fullName: "", email: "", phone: "", licenseNumber: "", status: "Active" });
      })
      .catch(err => console.error("Error adding customer:", err));
  };

  const handleDelete = (id, fullName) => {
    if (window.confirm(`Are you sure you want to delete customer: ${fullName}?`)) {
      fetch(`http://localhost:5272/api/Customers/${id}`, { method: "DELETE" })
        .then(res => {
          if (res.ok) setCustomers(customers.filter(c => c.customerId !== id));
          else alert("Error occurred while deleting the customer.");
        })
        .catch(err => alert("Error: " + err));
    }
  };

  return (
    <div className="container mt-4">
      <h2>Customers List</h2>

      {/* Add New Customer Button */}
      <button className="btn btn-success mb-3" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "Add New Customer"}
      </button>

      {/* Add New Customer Form */}
      {showForm && (
        <div className="mb-3 border p-3">
          <input type="text" placeholder="Full Name" name="fullName" value={newCustomer.fullName} onChange={handleAddChange} className="form-control mb-2" />
          <input type="email" placeholder="Email" name="email" value={newCustomer.email} onChange={handleAddChange} className="form-control mb-2" />
          <input type="text" placeholder="Phone" name="phone" value={newCustomer.phone} onChange={handleAddChange} className="form-control mb-2" />
          <input type="text" placeholder="License Number" name="licenseNumber" value={newCustomer.licenseNumber} onChange={handleAddChange} className="form-control mb-2" />
          <select name="status" value={newCustomer.status} onChange={handleAddChange} className="form-control mb-2">
            <option value="Active">Active</option>
            <option value="Blocked">Blocked</option>
          </select>
          <button className="btn btn-primary" onClick={handleAddCustomer}>Save</button>
        </div>
      )}

      {/* Filter Dropdown */}
      <div className="mb-3">
        <label>Filter by Status: </label>
        <select className="form-select w-auto d-inline-block ms-2" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Customers</option>
          <option value="Active">Active</option>
          <option value="Blocked">Blocked</option>
        </select>
      </div>

      {/* Customers Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>License</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers
            .filter(c => filter === "All" || c.status === filter)
            .map(c => (
              <tr key={c.customerId}>
                <td>{c.customerId}</td>
                <td>{c.fullName}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.licenseNumber}</td>
                <td>{c.status}</td>
                <td>
                  <button className="btn btn-primary btn-sm me-2" onClick={() => navigate(`/edit-customer/${c.customerId}`)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.customerId, c.fullName)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;