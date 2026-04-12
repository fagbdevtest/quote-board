using QuoteBoard.API.Models;

namespace QuoteBoard.API.Interfaces;

public interface IQuoteRepository
{
    Task<List<Quote>> GetAllAsync();
    Task<Quote?> GetRandomAsync();
    Task<Quote> CreateAsync(Quote quote);
    Task<bool> DeleteAsync(int id);
}