using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Songs;

[Authorize]
public class IndexModel : PageModel
{
    private readonly JsonDataService _dataService;

    public IndexModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    public List<Song> Songs { get; set; } = new();

    public async Task OnGetAsync()
    {
        Songs = await _dataService.GetSongsAsync();
    }

    public async Task<IActionResult> OnPostDeleteAsync(string slug)
    {
        var songs = await _dataService.GetSongsAsync();
        songs.RemoveAll(s => s.Slug == slug);
        await _dataService.SaveSongsAsync(songs);
        return RedirectToPage();
    }
}
