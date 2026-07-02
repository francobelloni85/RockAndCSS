using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RockAdmin.Services;

namespace RockAdmin.Pages.Admin;

[Authorize]
public class EditFileModel : PageModel
{
    private readonly JsonDataService _dataService;

    public EditFileModel(JsonDataService dataService)
    {
        _dataService = dataService;
    }

    [BindProperty]
    public string FileName { get; set; } = string.Empty;

    [BindProperty]
    public string FileContent { get; set; } = string.Empty;

    public bool IsSuccess { get; set; }
    public string ErrorMessage { get; set; } = string.Empty;

    public async Task<IActionResult> OnGetAsync(string file)
    {
        if (string.IsNullOrEmpty(file) || !file.EndsWith(".json"))
        {
            return RedirectToPage("/Admin/Index");
        }

        FileName = file;
        FileContent = await _dataService.GetFileContentAsync(FileName);
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        try
        {
            await _dataService.SaveFileContentAsync(FileName, FileContent);
            IsSuccess = true;
        }
        catch (JsonException ex)
        {
            ErrorMessage = "Errore di sintassi JSON: " + ex.Message + ". Controlla virgole e virgolette.";
        }
        catch (Exception ex)
        {
            ErrorMessage = "Errore durante il salvataggio: " + ex.Message;
        }

        return Page();
    }
}
