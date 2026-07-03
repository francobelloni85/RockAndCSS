using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.AspNetCore.RateLimiting;

namespace RockAdmin.Pages.Admin;

[EnableRateLimiting("BruteForceProtection")]
public class LoginModel : PageModel
{
    private readonly IConfiguration _configuration;
    private readonly RockAdmin.Services.JsonDataService _dataService;

    public LoginModel(IConfiguration configuration, RockAdmin.Services.JsonDataService dataService)
    {
        _configuration = configuration;
        _dataService = dataService;
    }

    [BindProperty]
    public string Password { get; set; } = string.Empty;

    public string ErrorMessage { get; set; } = string.Empty;

    public IActionResult OnGet()
    {
        if (User.Identity?.IsAuthenticated == true)
            return RedirectToPage("/Admin/Index");
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        var expectedPassword = _configuration["AdminPassword"] ?? "admin123";

        if (Password == expectedPassword)
        {
            var claims = new List<Claim> { new Claim(ClaimTypes.Name, "Admin") };
            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
            var principal = new ClaimsPrincipal(identity);

            await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, principal);
            await _dataService.LogAdminActionAsync("Accesso effettuato alla Dashboard Admin");

            return RedirectToPage("/Admin/Index");
        }

        ErrorMessage = "Password errata.";
        return Page();
    }
}
