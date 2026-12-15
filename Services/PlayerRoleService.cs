using CS2Scout.Api.Models;
using System.Globalization;

namespace CS2Scout.Api.Services
{
    public class PlayerRoleService : IPlayerRoleService
    {
        private const double SniperMean = 0.10, SniperStd = 0.06;
        private const double EntryMean = 0.20, EntryStd = 0.025;
        private const double ClutchMean = 0.38, ClutchStd = 0.045;
        private const double UtilMean = 4.20, UtilStd = 1.10;
        private const double KdMean = 1.00, KdStd = 0.16;
        private const double AdrMean = 76.0, AdrStd = 9.0;
        private const double HsMean = 48.0, HsStd = 7.5;

        private const double SpecialistThreshold = 0.45;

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
            double kd = Parse(playerStatsDTO.KdRatio);
            double adr = Parse(playerStatsDTO.Adr);
            double hs = Parse(playerStatsDTO.AverageHeadshotsPercentage);

            double zSniper = Z(sniper, SniperMean, SniperStd);
            double zEntry = Z(entry, EntryMean, EntryStd);
            double zClutch = Z(clutch1v1, ClutchMean, ClutchStd);
            double zUtil = Z(utility, UtilMean, UtilStd);
            double zKd = OptionalZ(kd, KdMean, KdStd);
            double zAdr = OptionalZ(adr, AdrMean, AdrStd);
            double zHs = OptionalZ(hs, HsMean, HsStd);

            var candidates = new[]
            {
                new
                {
                    Role = "AWPer",
                    ZScore = sniper >= 0.13
                        ? 0.85 * zSniper + 0.15 * zKd
                        : double.NegativeInfinity
                },
                new
                {
                    Role = "Entry Fragger",
                    ZScore = entry >= 0.215
                        ? 0.75 * zEntry + 0.25 * zAdr
                        : double.NegativeInfinity
                },
                new
                {
                    Role = "Star Rifler",
                    ZScore = (kd >= 1.05 || adr >= 80.0 || hs >= 54.0)
                        ? 0.40 * zHs + 0.35 * zAdr + 0.25 * zKd
                        : double.NegativeInfinity
                },
                new
                {
                    Role = "Clutcher",
                    ZScore = clutch1v1 >= 0.40
                        ? 0.75 * zClutch + 0.25 * zKd
                        : double.NegativeInfinity
                },
                new
                {
                    Role = "Utility Support",
                    ZScore = utility >= 4.80
                        ? zUtil
                        : double.NegativeInfinity
                }
            };

            var best = candidates.MaxBy(c => c.ZScore)!;

            if (double.IsNegativeInfinity(best.ZScore) || best.ZScore < SpecialistThreshold)
            {
                int balancedScore = (int)Math.Clamp(Math.Round(50.0 + (zKd + zAdr) * 5.0), 35, 75);
                return new PlayerRoleDTO("All-Rounder", balancedScore);
            }

            return new PlayerRoleDTO(best.Role, ToScore(best.ZScore));
        }

        private static double Z(double value, double mean, double std) => (value - mean) / std;

        private static double OptionalZ(double value, double mean, double std) =>
            value > 0 ? (value - mean) / std : 0.0;

        private static int ToScore(double zScore)
        {
            double sigmoid = 100.0 / (1.0 + Math.Exp(-1.25 * zScore));
            return (int)Math.Clamp(Math.Round(sigmoid), 1, 100);
        }

        private static double Parse(string? value)
        {
            if (string.IsNullOrWhiteSpace(value))
                return 0;

            return double.TryParse(value, NumberStyles.Any, CultureInfo.InvariantCulture, out var num)
                   && !double.IsNaN(num) && !double.IsInfinity(num)
                ? num
                : 0;
        }
    }
}