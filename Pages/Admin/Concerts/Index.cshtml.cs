using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Concerts;

[Authorize]
public class IndexModel : PageModel
{
    private readonly JsonDataService _dataService;

    public IndexModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    public List<Concert> Concerts { get; set; } = new();

    public async Task OnGetAsync()
    {
        Concerts = await _dataService.GetConcertsAsync();
    }

    public async Task<IActionResult> OnPostDeleteAsync(string id)
    {
        var concerts = await _dataService.GetConcertsAsync();
        concerts.RemoveAll(c => c.Id == id);
        await _dataService.SaveConcertsAsync(concerts);
        return RedirectToPage();
    }
}
