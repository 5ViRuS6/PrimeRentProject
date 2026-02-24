import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AddReservation = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [cars, setCars] = useState([]);
  const [reservation, setReservation] = useState({
    customerId: "",
    carId: "",
    startDate: "",
    endDate: "",
    status: "Active",
    paymentStatus: "Unpaid"
  });

  useEffect(() => {
    // Fetch customers and cars
    Promise.all([
      fetch("http://localhost:5272/api/Customers").then(res => res.json()),
      fetch("http://localhost:5272/api/Cars").then(res => res.json())
    ]).then(([custData, carData]) => {
      setCustomers(custData);
      setCars(carData);
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReservation(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    fetch("http://localhost:5272/api/Reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation)
    })
    .then(res => res.json())
    .then(() => navigate("/reservations"))
    .catch(err => alert("Error: " + err));
  };

  return (
      <div className="container mt-4">
        <div className="form-page">
          <div className="form-card">
      <h2>Add New Reservation</h2>
      <div className="mb-3">
        <label>Customer</label>
        <select className="form-select" name="customerId" value={reservation.customerId} onChange={handleChange}>
          <option value="">Select Customer</option>
          {customers.map(c => <option key={c.customerId} value={c.customerId}>{c.fullName}</option>)}
        </select>
      </div>
      <div className="mb-3">
        <label>Car</label>
        <select className="form-select" name="carId" value={reservation.carId} onChange={handleChange}>
          <option value="">Select Car</option>
          {cars.map(c => <option key={c.carId} value={c.carId}>{c.carName}</option>)}
        </select>
      </div>
      <div className="mb-3">
        <label>Start Date</label>
        <input type="date" className="form-control" name="startDate" value={reservation.startDate} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label>End Date</label>
        <input type="date" className="form-control" name="endDate" value={reservation.endDate} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label>Status</label>
        <select className="form-select" name="status" value={reservation.status} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
      <div className="mb-3">
        <label>Payment Status</label>
        <select className="form-select" name="paymentStatus" value={reservation.paymentStatus} onChange={handleChange}>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>
      </div>
      <button className="btn btn-success" onClick={handleSave}>Save</button>
    </div>
    </div>
    </div>
  );
};

export default AddReservation;