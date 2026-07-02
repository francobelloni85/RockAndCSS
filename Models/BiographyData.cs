using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class BiographyData
{
    [JsonPropertyName("story")] public string Story { get; set; } = string.Empty;
    [JsonPropertyName("timeline")] public List<TimelineEvent> Timeline { get; set; } = new();
    [JsonPropertyName("members")] public List<BandMember> Members { get; set; } = new();
}

public class TimelineEvent
{
    [JsonPropertyName("year")] public int Year { get; set; }
    [JsonPropertyName("event")] public string Event { get; set; } = string.Empty;
}

public class BandMember
{
    [JsonPropertyName("name")] public string Name { get; set; } = string.Empty;
    [JsonPropertyName("role")] public string Role { get; set; } = string.Empty;
    [JsonPropertyName("since")] public int Since { get; set; }
    [JsonPropertyName("until")] public int? Until { get; set; }
    [JsonPropertyName("active")] public bool Active { get; set; }
    [JsonPropertyName("bio")] public string? Bio { get; set; }
}
