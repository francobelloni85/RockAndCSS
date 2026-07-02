using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Albums;

[Authorize]
public class EditModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public Album AlbumItem { get; set; } = new();

    [BindProperty]
    public string OriginalSlug { get; set; } = string.Empty;

    public async Task<IActionResult> OnGetAsync(string? slug)
    {
        if (!string.IsNullOrEmpty(slug))
        {
            var albums = await _dataService.GetAlbumsAsync();
            var item = albums.FirstOrDefault(a => a.Slug == slug);
            if (item == null) return RedirectToPage("/Admin/Albums/Index");
            
            AlbumItem = item;
            OriginalSlug = item.Slug;
        }
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        var albums = await _dataService.GetAlbumsAsync();
        
        // Pulizia eventuali tracce vuote inviate dal form o nullate da JS index gaps
        AlbumItem.Tracklist = AlbumItem.Tracklist
            .Where(t => t != null && !string.IsNullOrEmpty(t.Title))
            .OrderBy(t => t.TrackNumber)
            .ToList();

        var searchSlug = string.IsNullOrEmpty(OriginalSlug) ? AlbumItem.Slug : OriginalSlug;
        var existingIndex = albums.FindIndex(a => a.Slug == searchSlug);
        
        if (existingIndex >= 0)
        {
            albums[existingIndex] = AlbumItem;
        }
        else
        {
            albums.Add(AlbumItem);
        }

        await _dataService.SaveAlbumsAsync(albums);
        return RedirectToPage("/Admin/Albums/Index");
    }
}
