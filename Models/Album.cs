using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class Album
{
    [JsonPropertyName("slug")] public string Slug { get; set; } = string.Empty;
    [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
    [JsonPropertyName("year")] public int Year { get; set; }
    [JsonPropertyName("cover")] public string? Cover { get; set; }
    [JsonPropertyName("label")] public string? Label { get; set; }
    [JsonPropertyName("genre")] public string? Genre { get; set; }
    [JsonPropertyName("type")] public string? Type { get; set; }
    [JsonPropertyName("description")] public string? Description { get; set; }
    [JsonPropertyName("tracklist")] public List<Track> Tracklist { get; set; } = new();
}

public class Track
{
    [JsonPropertyName("trackNumber")] public int TrackNumber { get; set; }
    [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
    [JsonPropertyName("duration")] public string? Duration { get; set; }
    [JsonPropertyName("songSlug")] public string? SongSlug { get; set; }
}
