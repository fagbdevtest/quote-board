using QuoteBoard.API.Models;

namespace QuoteBoard.API.Interfaces;

public interface IQuoteService
{
    Task<List<Quote>> GetAllAsync();
    Task<Quote?> GetRandomAsync();
    Task<Quote> CreateAsync(string text, string author);
    Task<bool> DeleteAsync(int id);
}