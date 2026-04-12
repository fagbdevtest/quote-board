using Microsoft.EntityFrameworkCore;
using QuoteBoard.API.Data;
using QuoteBoard.API.Interfaces;
using QuoteBoard.API.Models;

namespace QuoteBoard.API.Repositories;

public class QuoteRepository : IQuoteRepository
{
    private readonly AppDbContext _context;

    public QuoteRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Quote>> GetAllAsync()
    {
        return await _context.Quotes.OrderByDescending(q => q.CreatedAt).ToListAsync();
    }

    public async Task<Quote?> GetRandomAsync()
    {
        var count = await _context.Quotes.CountAsync();
        if (count == 0) return null;

        var randomIndex = new Random().Next(0, count);
        return await _context.Quotes.Skip(randomIndex).FirstOrDefaultAsync();
    }

    public async Task<Quote> CreateAsync(Quote quote)
    {
        _context.Quotes.Add(quote);
        await _context.SaveChangesAsync();
        return quote;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var quote = await _context.Quotes.FindAsync(id);
        if (quote == null) return false;

        _context.Quotes.Remove(quote);
        await _context.SaveChangesAsync();
        return true;
    }
}