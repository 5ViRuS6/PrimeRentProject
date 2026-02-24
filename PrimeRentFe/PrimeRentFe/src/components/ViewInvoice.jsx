import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const InvoiceDetail = () => {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5272/api/InvoiceDetail/${id}`)
      .then(res => res.json())
      .then(data => setInvoice(data))
      .catch(err => console.error("Error fetching invoice:", err));
  }, [id]);

  if (!invoice) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h2>Invoice Details</h2>

      <h4>Invoice Information</h4>
      <p><strong>Invoice ID:</strong> {invoice.invoiceId}</p>
      <p><strong>Invoice Date:</strong> {invoice.date}</p>
      <p><strong>Total Amount:</strong> ${invoice.totalAmount}</p>
      <p><strong>Payment Status:</strong> {invoice.paymentStatus}</p>

      <h4>Reservation Information</h4>
      <p><strong>Reservation ID:</strong> {invoice.reservationId}</p>
      <p><strong>Start Date:</strong> {invoice.startDate}</p>
      <p><strong>End Date:</strong> {invoice.endDate}</p>
      <p><strong>Status:</strong> {invoice.reservationStatus}</p>

      <h4>Customer Information</h4>
      <p><strong>Full Name:</strong> {invoice.customerName}</p>
      <p><strong>Phone:</strong> {invoice.phone}</p>
      <p><strong>Email:</strong> {invoice.email}</p>
      <p><strong>License Number:</strong> {invoice.licenseNumber}</p>

      <h4>Car Information</h4>
      <p><strong>Car Name:</strong> {invoice.carName}</p>
      <p><strong>Brand:</strong> {invoice.brand}</p>
      <p><strong>Price/Day:</strong> ${invoice.pricePerDay}</p>
    </div>
  );
};

export default InvoiceDetail;