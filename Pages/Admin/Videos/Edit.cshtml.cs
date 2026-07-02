using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Videos;

[Authorize]
public class EditModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public Video VideoItem { get; set; } = new();

    public async Task<IActionResult> OnGetAsync(string? id)
    {
        if (!string.IsNullOrEmpty(id))
        {
            var videos = await _dataService.GetVideosAsync();
            var item = videos.FirstOrDefault(v => v.Id == id);
            if (item == null) return RedirectToPage("/Admin/Videos/Index");
            VideoItem = item;
        }
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        var videos = await _dataService.GetVideosAsync();
        
        var existingIndex = videos.FindIndex(v => v.Id == VideoItem.Id);
        
        if (existingIndex >= 0)
        {
            videos[existingIndex] = VideoItem;
        }
        else
        {
            if (string.IsNullOrEmpty(VideoItem.Id))
                VideoItem.Id = Guid.NewGuid().ToString("N").Substring(0, 8);
                
            videos.Add(VideoItem);
        }

        await _dataService.SaveVideosAsync(videos);
        return RedirectToPage("/Admin/Videos/Index");
    }
}
