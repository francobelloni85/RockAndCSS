using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Gallery;

[Authorize]
public class IndexModel : PageModel
{
    private readonly JsonDataService _dataService;

    public IndexModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    public List<Photo> Photos { get; set; } = new();

    public async Task OnGetAsync()
    {
        Photos = await _dataService.GetGalleryAsync();
    }

    public async Task<IActionResult> OnPostDeleteAsync(string id)
    {
        var photos = await _dataService.GetGalleryAsync();
        photos.RemoveAll(p => p.Id == id);
        await _dataService.SaveGalleryAsync(photos);
        return RedirectToPage();
    }
}
