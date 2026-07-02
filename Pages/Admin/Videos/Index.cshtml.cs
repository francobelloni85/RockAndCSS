using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Videos;

[Authorize]
public class IndexModel : PageModel
{
    private readonly JsonDataService _dataService;

    public IndexModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    public List<Video> Videos { get; set; } = new();

    public async Task OnGetAsync()
    {
        Videos = await _dataService.GetVideosAsync();
    }

    public async Task<IActionResult> OnPostDeleteAsync(string id)
    {
        var videos = await _dataService.GetVideosAsync();
        videos.RemoveAll(v => v.Id == id);
        await _dataService.SaveVideosAsync(videos);
        return RedirectToPage();
    }
}
