using System.Text.Json;
using RockAdmin.Models;

namespace RockAdmin.Services;

public class JsonDataService
{
    private readonly IWebHostEnvironment _env;
    private readonly string _dataPath;

    public JsonDataService(IWebHostEnvironment env)
    {
        _env = env;
        _dataPath = Path.Combine(_env.WebRootPath, "data");
    }

    public async Task<BandData> GetBandDataAsync()
    {
        var file = Path.Combine(_dataPath, "band.json");
        if (!File.Exists(file)) return new BandData();
        
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<BandData>(json) ?? new BandData();
    }

    public async Task LogAdminActionAsync(string action)
    {
        var logFile = Path.Combine(_env.ContentRootPath, "admin_audit.log");
        var timestamp = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss");
        await File.AppendAllTextAsync(logFile, $"[{timestamp}] {action}\n");
    }

    public async Task SaveBandDataAsync(BandData data)
    {
        var file = Path.Combine(_dataPath, "band.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        var json = JsonSerializer.Serialize(data, options);
        await File.WriteAllTextAsync(file, json);
        await LogAdminActionAsync("Modificate le informazioni generali della band (band.json)");
    }

    // --- Video Methods ---
    public async Task<List<Video>> GetVideosAsync()
    {
        var file = Path.Combine(_dataPath, "videos.json");
        if (!File.Exists(file)) return new List<Video>();
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<List<Video>>(json) ?? new List<Video>();
    }

    public async Task SaveVideosAsync(List<Video> data)
    {
        var file = Path.Combine(_dataPath, "videos.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        await File.WriteAllTextAsync(file, JsonSerializer.Serialize(data, options));
        await LogAdminActionAsync($"Salvati/Modificati Video. Totale: {data.Count}");
    }

    // --- Gallery Methods ---
    public async Task<List<Photo>> GetGalleryAsync()
    {
        var file = Path.Combine(_dataPath, "gallery.json");
        if (!File.Exists(file)) return new List<Photo>();
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<List<Photo>>(json) ?? new List<Photo>();
    }

    public async Task SaveGalleryAsync(List<Photo> data)
    {
        var file = Path.Combine(_dataPath, "gallery.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        await File.WriteAllTextAsync(file, JsonSerializer.Serialize(data, options));
        await LogAdminActionAsync($"Salvata/Modificata Galleria. Totale foto: {data.Count}");
    }

    // --- Blog Methods ---
    public async Task<List<BlogPost>> GetBlogPostsAsync()
    {
        var file = Path.Combine(_dataPath, "blog.json");
        if (!File.Exists(file)) return new List<BlogPost>();
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<List<BlogPost>>(json) ?? new List<BlogPost>();
    }

    public async Task SaveBlogPostsAsync(List<BlogPost> data)
    {
        var file = Path.Combine(_dataPath, "blog.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        await File.WriteAllTextAsync(file, JsonSerializer.Serialize(data, options));
        await LogAdminActionAsync($"Salvati/Modificati Post del Blog. Totale: {data.Count}");
    }

    // --- Album Methods ---
    public async Task<List<Album>> GetAlbumsAsync()
    {
        var file = Path.Combine(_dataPath, "albums.json");
        if (!File.Exists(file)) return new List<Album>();
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<List<Album>>(json) ?? new List<Album>();
    }

    public async Task SaveAlbumsAsync(List<Album> data)
    {
        var file = Path.Combine(_dataPath, "albums.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        await File.WriteAllTextAsync(file, JsonSerializer.Serialize(data, options));
        await LogAdminActionAsync($"Salvati/Modificati Album. Totale: {data.Count}");
    }

    // --- Song Methods ---
    public async Task<List<Song>> GetSongsAsync()
    {
        var file = Path.Combine(_dataPath, "songs.json");
        if (!File.Exists(file)) return new List<Song>();
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<List<Song>>(json) ?? new List<Song>();
    }

    public async Task SaveSongsAsync(List<Song> data)
    {
        var file = Path.Combine(_dataPath, "songs.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        await File.WriteAllTextAsync(file, JsonSerializer.Serialize(data, options));
        await LogAdminActionAsync($"Salvate/Modificate Canzoni. Totale: {data.Count}");
    }

    // --- Concert Methods ---
    public async Task<List<Concert>> GetConcertsAsync()
    {
        var file = Path.Combine(_dataPath, "concerts.json");
        if (!File.Exists(file)) return new List<Concert>();
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<List<Concert>>(json) ?? new List<Concert>();
    }

    public async Task SaveConcertsAsync(List<Concert> data)
    {
        var file = Path.Combine(_dataPath, "concerts.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        await File.WriteAllTextAsync(file, JsonSerializer.Serialize(data, options));
        await LogAdminActionAsync($"Salvati/Modificati Concerti. Totale: {data.Count}");
    }

    // --- Biography Methods ---
    public async Task<BiographyData> GetBiographyAsync()
    {
        var file = Path.Combine(_dataPath, "biography.json");
        if (!File.Exists(file)) return new BiographyData();
        var json = await File.ReadAllTextAsync(file);
        return JsonSerializer.Deserialize<BiographyData>(json) ?? new BiographyData();
    }

    public async Task SaveBiographyAsync(BiographyData data)
    {
        var file = Path.Combine(_dataPath, "biography.json");
        var options = new JsonSerializerOptions { WriteIndented = true };
        await File.WriteAllTextAsync(file, JsonSerializer.Serialize(data, options));
        await LogAdminActionAsync("Modificata la Biografia della band");
    }

    // --- Generic Raw File Methods ---

    public async Task<string> GetFileContentAsync(string fileName)
    {
        // Prevent directory traversal attacks
        var safeFileName = Path.GetFileName(fileName);
        var file = Path.Combine(_dataPath, safeFileName);
        
        if (!File.Exists(file)) return string.Empty;
        return await File.ReadAllTextAsync(file);
    }

    public async Task SaveFileContentAsync(string fileName, string content)
    {
        var safeFileName = Path.GetFileName(fileName);
        var file = Path.Combine(_dataPath, safeFileName);
        
        // Ensure valid JSON before saving
        using (JsonDocument.Parse(content))
        {
            await File.WriteAllTextAsync(file, content);
            await LogAdminActionAsync($"Modifica manuale RAW file: {safeFileName}");
        }
    }
}
