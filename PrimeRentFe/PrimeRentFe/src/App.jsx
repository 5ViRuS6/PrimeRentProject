import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import './App.css';

// Components
import Cars from "./components/Cars";
import EditCar from "./components/EditCar";
import Customers from "./components/Customers";
import EditCustomer from "./components/EditCustomer";
import Reservations from "./components/Reservations";
import EditReservation from "./components/EditReservation";
import AddReservation from "./components/AddReservation";
import Invoices from "./components/Invoices";
import ViewInvoice from "./components/ViewInvoice";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="app-wrapper">

        {isLoggedIn && (
          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
              <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  <li className="nav-item">
                    <Link className="nav-link" to="/">Dashboard</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/cars">Cars</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/customers">Customers</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/reservations">Reservations</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/invoices">Invoices</Link>
                  </li>
                  <li className="nav-item">
                    <button className="btn btn-danger ms-3" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        )}

        {/* Main Content */}
        <div className="container mt-4">
          <Routes>
            {/* Login */}
            <Route
              path="/login"
              element={isLoggedIn ? <Navigate to="/" /> : <Login setIsLoggedIn={setIsLoggedIn} />}
            />

            {/* Dashboard */}
            <Route
              path="/"
              element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
            />

            {/* Cars */}
            <Route
              path="/cars"
              element={isLoggedIn ? <Cars /> : <Navigate to="/login" />}
            />
            <Route
              path="/edit-car/:id"
              element={isLoggedIn ? <EditCar /> : <Navigate to="/login" />}
            />

            {/* Customers */}
            <Route
              path="/customers"
              element={isLoggedIn ? <Customers /> : <Navigate to="/login" />}
            />
            <Route
              path="/edit-customer/:id"
              element={isLoggedIn ? <EditCustomer /> : <Navigate to="/login" />}
            />

            {/* Reservations */}
            <Route
              path="/reservations"
              element={isLoggedIn ? <Reservations /> : <Navigate to="/login" />}
            />
            <Route
              path="/edit-reservation/:id"
              element={isLoggedIn ? <EditReservation /> : <Navigate to="/login" />}
            />
            <Route
              path="/add-reservation"
              element={isLoggedIn ? <AddReservation /> : <Navigate to="/login" />}
            />

            {/* Invoices */}
            <Route
              path="/invoices"
              element={isLoggedIn ? <Invoices /> : <Navigate to="/login" />}
            />
            <Route
              path="/invoice/:id"
              element={isLoggedIn ? <ViewInvoice /> : <Navigate to="/login" />}
            />

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="bg-dark text-white text-center p-3 mt-4">
          &copy; 2026 PrimeRent. -Farah Abomokh
        </footer>
      </div>
    </Router>
  );
}

export default App;