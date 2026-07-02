using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin;

[Authorize]
public class EditBiographyModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditBiographyModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public BiographyData BioData { get; set; } = new();

    public bool IsSuccess { get; set; }

    public async Task OnGetAsync()
    {
        BioData = await _dataService.GetBiographyAsync();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        // Pulizia liste (rimuovi righe vuote)
        BioData.Timeline = BioData.Timeline
            .Where(t => t != null && !string.IsNullOrEmpty(t.Event))
            .OrderBy(t => t.Year)
            .ToList();

        BioData.Members = BioData.Members
            .Where(m => m != null && !string.IsNullOrEmpty(m.Name))
            .ToList();

        await _dataService.SaveBiographyAsync(BioData);
        IsSuccess = true;
        
        return Page();
    }
}
