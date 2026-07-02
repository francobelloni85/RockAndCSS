using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Albums;

[Authorize]
public class IndexModel : PageModel
{
    private readonly JsonDataService _dataService;

    public IndexModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    public List<Album> Albums { get; set; } = new();

    public async Task OnGetAsync()
    {
        Albums = await _dataService.GetAlbumsAsync();
    }

    public async Task<IActionResult> OnPostDeleteAsync(string slug)
    {
        var albums = await _dataService.GetAlbumsAsync();
        albums.RemoveAll(a => a.Slug == slug);
        await _dataService.SaveAlbumsAsync(albums);
        return RedirectToPage();
    }
}
