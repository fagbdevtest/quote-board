using Microsoft.EntityFrameworkCore;
using QuoteBoard.API.Models;

namespace QuoteBoard.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Quote> Quotes { get; set; }
}