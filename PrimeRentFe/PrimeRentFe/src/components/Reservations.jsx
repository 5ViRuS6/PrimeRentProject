import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Reservations = () => {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [cars, setCars] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5272/api/Reservations").then(res => res.json()),
      fetch("http://localhost:5272/api/Cars").then(res => res.json()),
      fetch("http://localhost:5272/api/Customers").then(res => res.json())
    ])
      .then(([reservationsData, carsData, customersData]) => {
        setReservations(reservationsData);
        setCars(carsData);
        setCustomers(customersData);
        setLoading(false);
      })
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this reservation?")) {
      fetch(`http://localhost:5272/api/Reservations/${id}`, { method: "DELETE" })
        .then(res => {
          if (res.ok) setReservations(reservations.filter(r => r.reservationId !== id));
        });
    }
  };

  const getCarName = (carId) => cars.find(c => c.carId === carId)?.carName || "";
  const getCustomerName = (customerId) => customers.find(c => c.customerId === customerId)?.fullName || "";

  if (loading) return <p>Loading...</p>; 
  return (
    <div className="container mt-4">
      <h2>Reservations</h2>
      <button className="btn btn-success mb-3" onClick={() => navigate("/add-reservation")}>
        Add New Reservation
      </button>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Car</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map(r => (
            <tr key={r.reservationId}>
              <td>{r.reservationId}</td>
              <td>{getCustomerName(r.customerId)}</td>
              <td>{getCarName(r.carId)}</td>
              <td>{r.startDate}</td>
              <td>{r.endDate}</td>
              <td>{r.status}</td>
              <td>
                <button className="btn btn-primary btn-sm me-2" onClick={() => navigate(`/edit-reservation/${r.reservationId}`)}>Edit</button>
                <button className="btn btn-danger btn-sm me-2" onClick={() => handleDelete(r.reservationId)}>Delete</button>
                <button className="btn btn-info btn-sm" onClick={() => navigate(`/invoice/${r.reservationId}`)}>View Invoice</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reservations;