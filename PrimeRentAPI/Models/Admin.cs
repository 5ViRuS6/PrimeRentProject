using System;
using System.Collections.Generic;

namespace PrimeRentAPI.Models;

public partial class Admin
{



    public int AdminId { get; set; }

    public string Username { get; set; } = null!;

    public byte[] PasswordHash { get; set; } = null!;
}
public class AdminLoginRequest
{
    public string Username { get; set; }
    public string PasswordHash { get; set; }
}
