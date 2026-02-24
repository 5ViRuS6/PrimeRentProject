using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PrimeRentAPI.Data;
using PrimeRentAPI.Models;

namespace PrimeRentAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InvoiceDetailController : ControllerBase
    {
        private readonly AppDbContext _context;
        public InvoiceDetailController(AppDbContext context)
        {
            _context = context;
        }

        // GET api/InvoiceDetail/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<InvoiceDetail>> GetInvoiceDetail(int id)
        {
            var invoice = await _context.InvoiceDetails
                .Where(i => i.InvoiceId == id)
                .FirstOrDefaultAsync();

            if (invoice == null) return NotFound();

            return invoice;
        }
    }
}