using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class Photo
{
    [JsonPropertyName("id")] public string Id { get; set; } = Guid.NewGuid().ToString("N").Substring(0, 8);
    [JsonPropertyName("src")] public string Src { get; set; } = string.Empty;
    [JsonPropertyName("caption")] public string? Caption { get; set; }
    [JsonPropertyName("year")] public int? Year { get; set; }
    [JsonPropertyName("tags")] public List<string> Tags { get; set; } = new();
}
