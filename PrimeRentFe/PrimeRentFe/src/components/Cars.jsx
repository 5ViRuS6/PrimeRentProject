import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Cars = () => {
  const navigate = useNavigate();

  const [cars, setCars] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newCar, setNewCar] = useState({ carName: "", brand: "", pricePerDay: 0, status: "Available" });
  const [filter, setFilter] = useState("All"); // All / Available / Rented

  useEffect(() => {
    fetch("http://localhost:5272/api/Cars")
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.error("Error fetching cars:", err));
  }, []);

  const handleAddChange = (e) => {
    const { name, value } = e.target;
    setNewCar(prev => ({ ...prev, [name]: value }));
  };

  const handleAddCar = () => {
    fetch("http://localhost:5272/api/Cars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCar)
    })
      .then(res => res.json())
      .then(car => {
        setCars(prev => [...prev, car]);
        setShowForm(false);
        setNewCar({ carName: "", brand: "", pricePerDay: 0, status: "Available" });
      })
      .catch(err => console.error("Error adding car:", err));
  };

  const handleDelete = (id, carName) => {
    if (window.confirm(`Are you sure you want to delete car: ${carName}?`)) {
      fetch(`http://localhost:5272/api/Cars/${id}`, { method: "DELETE" })
        .then(res => {
          if (res.ok) setCars(cars.filter(c => c.carId !== id));
          else alert("Error occurred while deleting the car.");
        })
        .catch(err => alert("Error: " + err));
    }
  };

  return (
    <div className="container mt-4">
      <h2>Cars List</h2>

      {/* Add New Car Button */}
      <button className="btn btn-success mb-3" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "Add New Car"}
      </button>

      {/* Add New Car Form */}
      {showForm && (
        <div className="mb-3 border p-3">
          <input type="text" placeholder="Car Name" name="carName" value={newCar.carName} onChange={handleAddChange} className="form-control mb-2" />
          <input type="text" placeholder="Brand" name="brand" value={newCar.brand} onChange={handleAddChange} className="form-control mb-2" />
          <input type="number" placeholder="Price Per Day" name="pricePerDay" value={newCar.pricePerDay} onChange={handleAddChange} className="form-control mb-2" />
          <select name="status" value={newCar.status} onChange={handleAddChange} className="form-control mb-2">
            <option value="Available">Available</option>
            <option value="Rented">Rented</option>
          </select>
          <button className="btn btn-primary" onClick={handleAddCar}>Save</button>
        </div>
      )}

      {/* Filter Dropdown */}
      <div className="mb-3">
        <label>Filter by Status: </label>
        <select className="form-select w-auto d-inline-block ms-2" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Cars</option>
          <option value="Available">Available</option>
          <option value="Rented">Rented</option>
        </select>
      </div>

      {/* Cars Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Car Name</th>
            <th>Brand</th>
            <th>Price Per Day</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars
            .filter(car => filter === "All" || car.status === filter)
            .map(car => (
              <tr key={car.carId}>
                <td>{car.carId}</td>
                <td>{car.carName}</td>
                <td>{car.brand}</td>
                <td>{car.pricePerDay}</td>
                <td>{car.status}</td>
                <td>
                  <button className="btn btn-primary btn-sm me-2" onClick={() => navigate(`/edit-car/${car.carId}`)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(car.carId, car.carName)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Cars;