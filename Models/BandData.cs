using System.Text.Json.Serialization;

namespace RockAdmin.Models;

public class SocialLinks
{
    [JsonPropertyName("facebook")] public string? Facebook { get; set; }
    [JsonPropertyName("instagram")] public string? Instagram { get; set; }
    [JsonPropertyName("twitter")] public string? Twitter { get; set; }
    [JsonPropertyName("youtube")] public string? Youtube { get; set; }
    [JsonPropertyName("spotify")] public string? Spotify { get; set; }
}

public class BandData
{
    [JsonPropertyName("id")] public string Id { get; set; } = string.Empty;
    [JsonPropertyName("name")] public string Name { get; set; } = string.Empty;
    [JsonPropertyName("affiliateLink")] public string? AffiliateLink { get; set; }
    [JsonPropertyName("tagline")] public string? Tagline { get; set; }
    [JsonPropertyName("founded")] public int? Founded { get; set; }
    [JsonPropertyName("origin")] public string? Origin { get; set; }
    [JsonPropertyName("genre")] public List<string> Genre { get; set; } = new();
    [JsonPropertyName("heroImage")] public string? HeroImage { get; set; }
    [JsonPropertyName("bio")] public string? Bio { get; set; }
    [JsonPropertyName("social")] public SocialLinks Social { get; set; } = new();
    [JsonPropertyName("disclaimer")] public string? Disclaimer { get; set; }
}
