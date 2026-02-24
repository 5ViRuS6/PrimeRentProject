import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditCustomer = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    licenseNumber: "",
    status: "Active"
  });

  // Fetch customer data by id
  useEffect(() => {
    fetch(`http://localhost:5272/api/Customers/${id}`)
      .then(res => res.json())
      .then(data => setCustomer(data))
      .catch(err => console.error("Error fetching customer:", err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    fetch(`http://localhost:5272/api/Customers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(customer)
    })
      .then(res => {
        if (res.ok) {
          alert("Customer updated successfully!");
          navigate("/customers"); 
        } else {
          alert("Error updating customer.");
        }
      })
      .catch(err => alert("Error: " + err));
  };

  const handleCancel = () => {
    navigate("/customers");
  };

  return (
    <div className="form-page">
      <div className="form-card">
      <h2>Edit Customer</h2>
      <form>
        <div className="mb-3">
          <label>Full Name</label>
          <input type="text" className="form-control" name="fullName" value={customer.fullName} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" name="email" value={customer.email} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Phone</label>
          <input type="text" className="form-control" name="phone" value={customer.phone} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>License Number</label>
          <input type="text" className="form-control" name="licenseNumber" value={customer.licenseNumber} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Status</label>
          <select className="form-control" name="status" value={customer.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Blocked</option>
          </select>
        </div>
        <button type="button" className="btn btn-success me-2" onClick={handleSave}>Save</button>
        <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>
      </form>
       </div>
  </div>
  );
};

export default EditCustomer;