using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Songs;

[Authorize]
public class EditModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public Song SongItem { get; set; } = new();

    [BindProperty]
    public string OriginalSlug { get; set; } = string.Empty;

    [BindProperty]
    public string WritersString { get; set; } = string.Empty;

    public async Task<IActionResult> OnGetAsync(string? slug)
    {
        if (!string.IsNullOrEmpty(slug))
        {
            var songs = await _dataService.GetSongsAsync();
            var item = songs.FirstOrDefault(s => s.Slug == slug);
            if (item == null) return RedirectToPage("/Admin/Songs/Index");
            
            SongItem = item;
            OriginalSlug = item.Slug;
            WritersString = item.Writers != null ? string.Join(", ", item.Writers) : "";
        }
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        var songs = await _dataService.GetSongsAsync();
        
        SongItem.Writers = WritersString?.Split(',')
            .Select(w => w.Trim())
            .Where(w => !string.IsNullOrEmpty(w))
            .ToList() ?? new List<string>();

        var searchSlug = string.IsNullOrEmpty(OriginalSlug) ? SongItem.Slug : OriginalSlug;
        var existingIndex = songs.FindIndex(s => s.Slug == searchSlug);
        
        if (existingIndex >= 0)
        {
            songs[existingIndex] = SongItem;
        }
        else
        {
            songs.Add(SongItem);
        }

        await _dataService.SaveSongsAsync(songs);
        return RedirectToPage("/Admin/Songs/Index");
    }
}
