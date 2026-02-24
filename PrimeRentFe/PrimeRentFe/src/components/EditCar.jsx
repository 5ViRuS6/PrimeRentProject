import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditCar = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [car, setCar] = useState({
        carName: "",
        brand: "",
        pricePerDay: 0,
        status: "Available"
    });

    // Fetch car data by id
    useEffect(() => {
        fetch(`http://localhost:5272/api/Cars/${id}`)
            .then(res => res.json())
            .then(data => setCar(data))
            .catch(err => console.error("Error fetching car:", err));
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCar(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        fetch(`http://localhost:5272/api/Cars/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(car)
        })
            .then(res => {
                if (res.ok) {
                    alert("Car updated successfully!");
                    navigate("/cars"); // back to Cars list
                } else {
                    alert("Error updating car.");
                }
            })
            .catch(err => alert("Error: " + err));
    };

    return (
    <div className="form-page">
      <div className="form-card">
            <h2>Edit Car</h2>
            <form>
                <div className="mb-3">
                    <label>Car Name</label>
                    <input type="text" className="form-control" name="carName" value={car.carName} onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label>Brand</label>
                    <input type="text" className="form-control" name="brand" value={car.brand} onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label>Price Per Day</label>
                    <input type="number" className="form-control" name="pricePerDay" value={car.pricePerDay} onChange={handleChange} />
                </div>
                <div className="mb-3">
                    <label>Status</label>
                    <select className="form-control" name="status" value={car.status} onChange={handleChange}>
                        <option value="Available">Available</option>
                        <option value="Unavailable">Rented</option>
                    </select>
                </div>
                <div className="mb-3">
                    <button type="button" className="btn btn-success me-2" onClick={handleSave}>Save</button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate("/cars")}>Cancel</button>
                </div>      
            </form>
          </div>
        </div>
    );
};

export default EditCar;