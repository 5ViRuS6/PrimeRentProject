import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Invoices = () => {
    const [invoices, setInvoices] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5272/api/Invoices")
            .then(res => res.json())
            .then(data => setInvoices(data))
            .catch(err => console.error("Error fetching invoices:", err));
    }, []);

    return (
        <div className="container mt-4">
            <h2>Invoices</h2>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Invoice ID</th>
                        <th>Reservation ID</th>
                        <th>Customer</th>
                        <th>Car</th>
                        <th>Total Price</th>
                        <th>Payment Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {invoices.map(inv => (
                        <tr key={inv.invoiceId}>
                            <td>{inv.invoiceId}</td>
                            <td>{inv.reservationId}</td>
                            <td>{inv.customerName}</td>
                            <td>{inv.carName}</td>
                            <td>{inv.totalPrice}</td>
                            <td>{inv.paymentStatus}</td>
                            <td>{inv.date}</td>
                            <td>
                                <button
                                    className="btn btn-info btn-sm"
                                    onClick={() => navigate(`/invoice/${inv.invoiceId}`)}
                                >
                                    View
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Invoices;