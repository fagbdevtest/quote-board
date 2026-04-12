using QuoteBoard.API.Interfaces;
using QuoteBoard.API.Models;

namespace QuoteBoard.API.Services;

public class QuoteService : IQuoteService
{
    private readonly IQuoteRepository _repository;

    public QuoteService(IQuoteRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<Quote>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<Quote?> GetRandomAsync()
    {
        return await _repository.GetRandomAsync();
    }

    public async Task<Quote> CreateAsync(string text, string author)
    {
        if (string.IsNullOrWhiteSpace(text))
            throw new ArgumentException("Quote text cannot be empty.");

        if (string.IsNullOrWhiteSpace(author))
            throw new ArgumentException("Author cannot be empty.");

        var quote = new Quote { Text = text, Author = author };
        return await _repository.CreateAsync(quote);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }
}