import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditReservation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reservation, setReservation] = useState({
    customerId: "",
    carId: "",
    startDate: "",
    endDate: "",
    status: "Active",
  });
  const [customers, setCustomers] = useState([]);
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5272/api/Reservations/${id}`)
      .then(res => res.json())
      .then(data => setReservation(data));

    fetch("http://localhost:5272/api/Customers")
      .then(res => res.json())
      .then(data => setCustomers(data));

    fetch("http://localhost:5272/api/Cars")
      .then(res => res.json())
      .then(data => setCars(data));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReservation(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    fetch(`http://localhost:5272/api/Reservations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation),
    })
      .then(res => {
        if(res.ok) {
          alert("Reservation updated!");
          navigate("/reservations");
        }
      })
      .catch(err => console.error(err));
  };

  return (
  <div className="container mt-4">
    <div className="form-page">
      <div className="form-card">
      <h2>Edit Reservation</h2>
      {/* نفس الفورم مثل AddReservation.jsx */}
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

      <button className="btn btn-success me-2" onClick={handleSave}>Save</button>
      <button className="btn btn-secondary" onClick={() => navigate("/reservations")}>Cancel</button>
      </div>
    </div>
  </div>
  );
};

export default EditReservation;