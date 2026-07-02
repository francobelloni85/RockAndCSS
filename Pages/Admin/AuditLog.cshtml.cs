using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace RockAdmin.Pages.Admin;

[Authorize]
public class AuditLogModel : PageModel
{
    private readonly IWebHostEnvironment _env;

    public AuditLogModel(IWebHostEnvironment env)
    {
        _env = env;
    }

    public string LogContent { get; set; } = string.Empty;

    public async Task OnGetAsync()
    {
        var logFile = Path.Combine(_env.ContentRootPath, "admin_audit.log");
        if (System.IO.File.Exists(logFile))
        {
            var lines = await System.IO.File.ReadAllLinesAsync(logFile);
            LogContent = string.Join("\n", lines.Reverse()); // Mostra gli ultimi per primi
        }
    }

    public async Task<IActionResult> OnPostClearAsync()
    {
        var logFile = Path.Combine(_env.ContentRootPath, "admin_audit.log");
        if (System.IO.File.Exists(logFile))
        {
            await System.IO.File.WriteAllTextAsync(logFile, "");
        }
        return RedirectToPage();
    }
}
