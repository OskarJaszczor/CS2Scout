using CS2Scout.Api.Models;
using System.Globalization;

namespace CS2Scout.Api.Services
{
    public class PlayerRoleService : IPlayerRoleService
    {
        public PlayerRoleDTO CalculatePlayerRole(PlayerStatsDTO? playerStatsDTO)
        {
            if (playerStatsDTO == null)
            {
                return new PlayerRoleDTO("Unknown", 0);
            }

            double sniper = Parse(playerStatsDTO.SniperKillRate);
            double entry = Parse(playerStatsDTO.EntryRate);
            double clutch1v1 = Parse(playerStatsDTO.WinRate1v1);
            double utility = Parse(playerStatsDTO.UtilityDamagePerRound);

            var candidates = new[]
            {
                new { Role = "AWPer",           Score = Normalize(sniper,    min: 0.05, max: 0.25) },
                new { Role = "Entry Fragger",   Score = Normalize(entry,     min: 0.08, max: 0.24) },
                new { Role = "Clutcher",        Score = Normalize(clutch1v1, min: 0.20, max: 0.55) },
                new { Role = "Utility Support", Score = Normalize(utility,   min: 2.00, max: 7.50) }
            };

            var best = candidates.OrderByDescending(c => c.Score).First();

            if (best.Score <= 0)
            {
                return new PlayerRoleDTO("All-Rounder", 50);
            }

            int scoreValue = (int)Math.Clamp(Math.Round(best.Score), 1, 100);
            return new PlayerRoleDTO(best.Role, scoreValue);
        }

        private static double Normalize(double value, double min, double max)
        {
            if (value <= min) return 0;
            if (value >= max) return 100;
            return ((value - min) / (max - min)) * 100.0;
        }

        private static double Parse(string? value)
        {
            if (string.IsNullOrWhiteSpace(value))
                return 0;

            return double.TryParse(value, NumberStyles.Any, CultureInfo.InvariantCulture, out var num)
                ? num
                : 0;
        }
    }
}