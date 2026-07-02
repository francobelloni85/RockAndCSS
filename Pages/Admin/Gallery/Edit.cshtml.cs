using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Gallery;

[Authorize]
public class EditModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public Photo PhotoItem { get; set; } = new();

    [BindProperty]
    public string TagsString { get; set; } = string.Empty;

    public async Task<IActionResult> OnGetAsync(string? id)
    {
        if (!string.IsNullOrEmpty(id))
        {
            var photos = await _dataService.GetGalleryAsync();
            var item = photos.FirstOrDefault(p => p.Id == id);
            if (item == null) return RedirectToPage("/Admin/Gallery");
            PhotoItem = item;
            TagsString = string.Join(", ", item.Tags);
        }
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        var gallery = await _dataService.GetGalleryAsync();
        
        // Parse tags
        PhotoItem.Tags = TagsString?.Split(',')
            .Select(t => t.Trim())
            .Where(t => !string.IsNullOrEmpty(t))
            .ToList() ?? new List<string>();

        var existingIndex = gallery.FindIndex(p => p.Id == PhotoItem.Id);
        
        if (existingIndex >= 0)
        {
            gallery[existingIndex] = PhotoItem;
        }
        else
        {
            if (string.IsNullOrEmpty(PhotoItem.Id))
                PhotoItem.Id = Guid.NewGuid().ToString("N").Substring(0, 8);
                
            gallery.Add(PhotoItem);
        }

        await _dataService.SaveGalleryAsync(gallery);
        return RedirectToPage("/Admin/Gallery/Index");
    }
}
