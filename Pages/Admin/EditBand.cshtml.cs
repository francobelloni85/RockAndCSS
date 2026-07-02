using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin;

[Authorize]
public class EditBandModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditBandModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public BandData Band { get; set; } = new();

    public bool IsSuccess { get; set; }

    public async Task OnGetAsync()
    {
        Band = await _dataService.GetBandDataAsync();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        // We preserve genres since we didn't add them to the simple form
        var existing = await _dataService.GetBandDataAsync();
        Band.Genre = existing.Genre;
        
        await _dataService.SaveBandDataAsync(Band);
        IsSuccess = true;
        
        return Page();
    }
}
