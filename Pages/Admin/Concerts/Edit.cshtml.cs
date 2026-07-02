using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Concerts;

[Authorize]
public class EditModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public Concert ConcertItem { get; set; } = new();

    public async Task<IActionResult> OnGetAsync(string? id)
    {
        if (!string.IsNullOrEmpty(id))
        {
            var concerts = await _dataService.GetConcertsAsync();
            var item = concerts.FirstOrDefault(c => c.Id == id);
            if (item == null) return RedirectToPage("/Admin/Concerts/Index");
            ConcertItem = item;
        }
        else 
        {
            ConcertItem.Status = "past";
            ConcertItem.Country = "Italia";
        }
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        var concerts = await _dataService.GetConcertsAsync();
        
        var existingIndex = concerts.FindIndex(c => c.Id == ConcertItem.Id);
        if (existingIndex >= 0)
        {
            concerts[existingIndex] = ConcertItem;
        }
        else
        {
            if (string.IsNullOrEmpty(ConcertItem.Id))
                ConcertItem.Id = Guid.NewGuid().ToString("N").Substring(0, 8);
            concerts.Add(ConcertItem);
        }

        await _dataService.SaveConcertsAsync(concerts);
        return RedirectToPage("/Admin/Concerts/Index");
    }
}
