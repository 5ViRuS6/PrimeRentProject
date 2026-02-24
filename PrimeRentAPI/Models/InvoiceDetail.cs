using System;
using System.Collections.Generic;

namespace PrimeRentAPI.Models;

public partial class InvoiceDetail
{
    public int InvoiceId { get; set; }

    public DateOnly Date { get; set; }

    public decimal TotalAmount { get; set; }

    public string PaymentStatus { get; set; } = null!;

    public int ReservationId { get; set; }

    public DateOnly StartDate { get; set; }

    public DateOnly EndDate { get; set; }

    public string ReservationStatus { get; set; } = null!;

    public string CustomerName { get; set; } = null!;

    public string Phone { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string LicenseNumber { get; set; } = null!;

    public string CarName { get; set; } = null!;

    public string Brand { get; set; } = null!;

    public decimal PricePerDay { get; set; }
}
