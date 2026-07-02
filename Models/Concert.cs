using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class Concert
{
    [JsonPropertyName("id")] public string Id { get; set; } = Guid.NewGuid().ToString("N").Substring(0, 8);
    [JsonPropertyName("date")] public string Date { get; set; } = string.Empty;
    [JsonPropertyName("venue")] public string Venue { get; set; } = string.Empty;
    [JsonPropertyName("city")] public string City { get; set; } = string.Empty;
    [JsonPropertyName("country")] public string Country { get; set; } = string.Empty;
    [JsonPropertyName("tour")] public string? Tour { get; set; }
    [JsonPropertyName("status")] public string Status { get; set; } = "past";
    [JsonPropertyName("attendance")] public int? Attendance { get; set; }
    [JsonPropertyName("notes")] public string? Notes { get; set; }
}
