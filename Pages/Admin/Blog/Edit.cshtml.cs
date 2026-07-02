using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Blog;

[Authorize]
public class EditModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public BlogPost PostItem { get; set; } = new();

    [BindProperty]
    public string OriginalSlug { get; set; } = string.Empty;

    public async Task<IActionResult> OnGetAsync(string? slug)
    {
        if (!string.IsNullOrEmpty(slug))
        {
            var posts = await _dataService.GetBlogPostsAsync();
            var item = posts.FirstOrDefault(p => p.Slug == slug);
            if (item == null) return RedirectToPage("/Admin/Blog/Index");
            PostItem = item;
            OriginalSlug = item.Slug;
        }
        else 
        {
            // Default author
            PostItem.Author = "Admin";
            PostItem.Date = DateTime.Now.ToString("yyyy-MM-dd");
        }
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        var posts = await _dataService.GetBlogPostsAsync();
        
        // Use OriginalSlug to find the item, in case the user edited the slug itself
        var searchSlug = string.IsNullOrEmpty(OriginalSlug) ? PostItem.Slug : OriginalSlug;
        var existingIndex = posts.FindIndex(p => p.Slug == searchSlug);
        
        if (existingIndex >= 0)
        {
            posts[existingIndex] = PostItem;
        }
        else
        {
            if (string.IsNullOrEmpty(PostItem.Slug))
            {
                PostItem.Slug = PostItem.Title.ToLower().Replace(" ", "-");
            }
            posts.Add(PostItem);
        }

        await _dataService.SaveBlogPostsAsync(posts);
        return RedirectToPage("/Admin/Blog/Index");
    }
}
