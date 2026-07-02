using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class Song
{
    [JsonPropertyName("slug")] public string Slug { get; set; } = string.Empty;
    [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
    [JsonPropertyName("albumSlug")] public string? AlbumSlug { get; set; }
    [JsonPropertyName("year")] public int? Year { get; set; }
    [JsonPropertyName("duration")] public string? Duration { get; set; }
    [JsonPropertyName("writers")] public List<string> Writers { get; set; } = new();
    [JsonPropertyName("youtubeId")] public string? YoutubeId { get; set; }
    [JsonPropertyName("lyricsUrl")] public string? LyricsUrl { get; set; }
    [JsonPropertyName("excerpt")] public string? Excerpt { get; set; }
    [JsonPropertyName("lyrics")] public string? Lyrics { get; set; }
}
