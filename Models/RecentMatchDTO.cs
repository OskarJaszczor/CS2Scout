namespace CS2Scout.Api.Models
{
    public class RecentMatchDTO
    {
        public string MatchId { get; set; } = string.Empty;
        public string Map { get; set; } = string.Empty;
        public string Score { get; set; } = string.Empty;
        public bool IsWin { get; set; }
        public string Kills { get; set; } = "0";
        public string Deaths { get; set; } = "0";
        public string Assists { get; set; } = "0";
        public string KdRatio { get; set; } = "0";
        public string? Adr { get; set; }

        public RecentMatchDTO(
            string matchId,
            string map,
            string score,
            bool isWin,
            string kills,
            string deaths,
            string assists,
            string kdRatio,
            string? adr)
        {
            MatchId = matchId;
            Map = map;
            Score = score;
            IsWin = isWin;
            Kills = kills;
            Deaths = deaths;
            Assists = assists;
            KdRatio = kdRatio;
            Adr = adr;
        }
    }
}