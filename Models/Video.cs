using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class Video
{
    [JsonPropertyName("id")] public string Id { get; set; } = Guid.NewGuid().ToString("N").Substring(0, 8);
    [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
    [JsonPropertyName("youtubeId")] public string YoutubeId { get; set; } = string.Empty;
    [JsonPropertyName("category")] public string? Category { get; set; }
    [JsonPropertyName("year")] public int? Year { get; set; }
    [JsonPropertyName("description")] public string? Description { get; set; }
}
