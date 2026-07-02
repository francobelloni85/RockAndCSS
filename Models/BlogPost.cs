using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class BlogPost
{
    [JsonPropertyName("slug")] public string Slug { get; set; } = string.Empty;
    [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
    [JsonPropertyName("date")] public string Date { get; set; } = DateTime.Now.ToString("yyyy-MM-dd");
    [JsonPropertyName("author")] public string Author { get; set; } = string.Empty;
    [JsonPropertyName("category")] public string? Category { get; set; }
    [JsonPropertyName("image")] public string? Image { get; set; }
    [JsonPropertyName("summary")] public string? Summary { get; set; }
    [JsonPropertyName("content")] public string Content { get; set; } = string.Empty;
}
