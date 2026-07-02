using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Models;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin.Blog;

[Authorize]
public class IndexModel : PageModel
{
    private readonly JsonDataService _dataService;

    public IndexModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    public List<BlogPost> Posts { get; set; } = new();

    public async Task OnGetAsync()
    {
        Posts = await _dataService.GetBlogPostsAsync();
        // Ordina dal più recente al più vecchio
        Posts = Posts.OrderByDescending(p => p.Date).ToList();
    }

    public async Task<IActionResult> OnPostDeleteAsync(string slug)
    {
        var posts = await _dataService.GetBlogPostsAsync();
        posts.RemoveAll(p => p.Slug == slug);
        await _dataService.SaveBlogPostsAsync(posts);
        return RedirectToPage();
    }
}
