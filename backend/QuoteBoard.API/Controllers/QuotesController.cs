using Microsoft.AspNetCore.Mvc;
using QuoteBoard.API.Interfaces;

namespace QuoteBoard.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class QuotesController : ControllerBase
{
    private readonly IQuoteService _service;

    public QuotesController(IQuoteService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var quotes = await _service.GetAllAsync();
        return Ok(quotes);
    }

    [HttpGet("random")]
    public async Task<IActionResult> GetRandom()
    {
        var quote = await _service.GetRandomAsync();
        if (quote == null) return NotFound(new { message = "No quotes yet." });
        return Ok(quote);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateQuoteRequest request)
    {
        try
        {
            var quote = await _service.CreateAsync(request.Text, request.Author);
            return CreatedAtAction(nameof(GetAll), new { id = quote.Id }, quote);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _service.DeleteAsync(id);
        if (!deleted) return NotFound(new { message = "Quote not found." });
        return NoContent();
    }
}

public record CreateQuoteRequest(string Text, string Author);