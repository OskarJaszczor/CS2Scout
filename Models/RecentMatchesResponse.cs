using System.Text.Json.Serialization;

namespace CS2Scout.Api.Models
{
    public class RecentMatchesResponse
    {
        [JsonPropertyName("items")]
        public List<RecentMatchItem> Items { get; set; } = [];
    }

    public class RecentMatchItem
    {
        [JsonPropertyName("stats")]
        public RecentMatchStats? Stats { get; set; }
    }

    public class RecentMatchStats
    {
        [JsonPropertyName("Match Id")]
        public string? MatchId { get; set; }

        [JsonPropertyName("Map")]
        public string? Map { get; set; }

        [JsonPropertyName("Score")]
        public string? Score { get; set; }

        [JsonPropertyName("Result")]
        public string? Result { get; set; }

        [JsonPropertyName("Kills")]
        public string? Kills { get; set; }

        [JsonPropertyName("Deaths")]
        public string? Deaths { get; set; }

        [JsonPropertyName("Assists")]
        public string? Assists { get; set; }

        [JsonPropertyName("K/D Ratio")]
        public string? KdRatio { get; set; }

        [JsonPropertyName("ADR")]
        public string? Adr { get; set; }
    }
}