using System;
using System.Collections.Generic;

namespace PrimeRentAPI.Models;

public partial class Invoice
{
    public int InvoiceId { get; set; }

    public int ReservationId { get; set; }

    public string CustomerName { get; set; } = null!;

    public DateOnly Date { get; set; }

    public decimal TotalAmount { get; set; }

    public string PaymentStatus { get; set; } = null!;

    public virtual Reservation Reservation { get; set; } = null!;
}
