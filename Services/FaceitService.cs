using CS2Scout.Api.Models;
using System.Text.Json;

namespace CS2Scout.Api.Services
{
    public class FaceitService : IFaceitService
    {
        private readonly HttpClient _httpClient;
        private readonly ILogger<FaceitService> _logger;

        public FaceitService(HttpClient httpClient, ILogger<FaceitService> logger)
        {
            this._httpClient = httpClient;
            _logger = logger;
        }

        public async Task<PlayerDTO?> GetPlayerAsync(string nickname)
        {
            var encodedNick = Uri.EscapeDataString(nickname);
            var response = await _httpClient.GetAsync($"players?nickname={encodedNick}");

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogInformation("Nie udało się pobrać gracza {Nickname}. Status: {StatusCode}", nickname, response.StatusCode);
                return null;
            }

            var rawJson = await response.Content.ReadAsStringAsync();
            var faceitPlayer = JsonSerializer.Deserialize<FaceitServerResponse>(rawJson);

            if (faceitPlayer?.Games?.Cs2 == null)
            {
                _logger.LogInformation("Gracz {Nickname} nie posiada profilu CS2 na Faceit.", nickname);
                return null;
            }


            PlayerDTO playerDTO = new PlayerDTO
            (
                faceitPlayer.Nickname ?? nickname,
                faceitPlayer.PlayerId ?? string.Empty,
                faceitPlayer.Avatar ?? string.Empty,
                faceitPlayer.Country ?? string.Empty,
                faceitPlayer.Games.Cs2.FaceitElo,
                faceitPlayer.Games.Cs2.SkillLevel
            );


            return playerDTO;
        }

        public async Task<PlayerStatsDTO?> GetPlayerStatsAsync(string playerId)
        {
            var response = await _httpClient.GetAsync($"players/{playerId}/stats/cs2");

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogWarning("Brak statystyk CS2 dla playerId {PlayerId}. Status: {StatusCode}", playerId, response.StatusCode);
                return null;
            }

            var rawJson = await response.Content.ReadAsStringAsync();
            var faceitPlayerStats = JsonSerializer.Deserialize<PlayerStatsResponse>(rawJson);

            if (faceitPlayerStats?.LifeTimeStats == null)
                return null;

            var lt = faceitPlayerStats.LifeTimeStats;

            PlayerStatsDTO playerStatsDTO = new PlayerStatsDTO
            (
                lt.Matches,
                lt.WinRatePercentage,
                lt.AverageKdRatio,
                lt.Adr,
                lt.AverageHeadshotsPercentage,
                lt.SniperKillRate,
                lt.EntryRate,
                lt.WinRate1v1,
                lt.UtilityDamagePerRound,
                lt.CurrentWinStreak,
                lt.LongestWinStreak,
                lt.RecentResults

            );

            return playerStatsDTO;
        }

        public async Task<List<RecentMatchDTO>> GetRecentMatchesAsync(string playerId, int limit = 10)
        {
            var response = await _httpClient.GetAsync($"players/{playerId}/games/cs2/stats?limit={limit}");

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogWarning("Brak historii meczów CS2 dla playerId {PlayerId}. Status: {StatusCode}", playerId, response.StatusCode);
                return [];
            }

            var rawJson = await response.Content.ReadAsStringAsync();
            var matchesResponse = JsonSerializer.Deserialize<RecentMatchesResponse>(rawJson);

            if (matchesResponse?.Items == null || matchesResponse.Items.Count == 0)
                return [];

            return matchesResponse.Items
                .Where(item => item.Stats != null)
                .Select(item =>
                {
                    var s = item.Stats!;
                    return new RecentMatchDTO(
                        s.MatchId ?? string.Empty,
                        s.Map ?? "Unknown",
                        s.Score ?? string.Empty,
                        s.Result == "1",
                        s.Kills ?? "0",
                        s.Deaths ?? "0",
                        s.Assists ?? "0",
                        s.KdRatio ?? "0",
                        s.Adr
                    );
                })
                .ToList();
        }


    }
}
