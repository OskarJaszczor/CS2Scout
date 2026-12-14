using CS2Scout.Api.Models;
using CS2Scout.Api.Services;


namespace CS2Scout.Tests
{
    public class PlayerRoleServiceTests
    {
        private readonly PlayerRoleService _sut;
        public PlayerRoleServiceTests()
        {
            _sut = new PlayerRoleService();
        }

        [Fact]
        public void CalculatePlayerRole_WhenStatsAreNull_ReturnsUnknown()
        {
            var result = _sut.CalculatePlayerRole(null);
            
            Assert.NotNull(result);
            Assert.Equal("Unknown", result.role);
            Assert.Equal(0, result.attribute);
        }

        [Fact]
        public void CalculatePlayerRole_WhenMainStatsAreZero_ReturnsAllRounder()
        {
            var player = CreateStats("0", "0", "0", "0", "0", "0", "0");
            var result = _sut.CalculatePlayerRole(player);

            Assert.Equal("All-Rounder", result.role);
            Assert.Equal(50, result.attribute);
        }

        [Theory]
        [InlineData("1.15", "75.0", "32", "0.25", "0.19", "0.39", "3.50", "AWPer", 88, 98)]
        [InlineData("1.20", "86.69", "54", "0.03", "0.24", "0.38", "5.19", "Entry Fragger", 82, 92)]
        [InlineData("1.13", "82.98", "58", "0.03", "0.22", "0.36", "4.18", "Star Rifler", 72, 84)]
        [InlineData("1.16", "76.0", "48", "0.04", "0.18", "0.46", "4.00", "Clutcher", 82, 92)]
        [InlineData("0.96", "74.0", "47", "0.02", "0.18", "0.37", "6.40", "Utility Support", 86, 96)]
        [InlineData("0.97", "70.15", "51", "0.04", "0.17", "0.33", "3.49", "All-Rounder", 40, 55)]
        public void CalculatePlayerRole_WhenPlayerFitsProfile_ReturnsExpectedRoleAndScoreRange(
             string kd,
             string adr,
             string hs,
             string sniper,
             string entry,
             string clutch1v1,
             string utility,
             string expectedRole,
             int minExpectedScore,
             int maxExpectedScore)
        {
            var player = CreateStats(kd, adr, hs, sniper, entry, clutch1v1, utility);

            var result = _sut.CalculatePlayerRole(player);

            Assert.Equal(expectedRole, result.role);
            Assert.InRange(result.attribute, minExpectedScore, maxExpectedScore);
        }

        [Fact]
        public void CalculatePlayerRole_WhenAttributeHigherThanMaximum_ReturnsMax()
        {
            var player = CreateStats("1.5", "95", "40", "1.1", "0.20", "0.38", "4.0");
            var result = _sut.CalculatePlayerRole(player);

            Assert.Equal("AWPer", result.role);
            Assert.Equal(100, result.attribute);
        }

        [Fact]
        public void CalculatePlayerRole_WrongApiData_ReturnsDefaultData()
        {
            var wrongPlayer = CreateStats("abc", "", "N/A", "", "N/A", "abc", null!);
            var result = _sut.CalculatePlayerRole(wrongPlayer);

            Assert.Equal("All-Rounder", result.role);
            Assert.Equal(50, result.attribute);
        }

        private static PlayerStatsDTO CreateStats(
                    string kd,
                    string adr,
                    string hs,
                    string sniper,
                    string entry,
                    string clutch1v1,
                    string utility)
        {
            return new PlayerStatsDTO("0", "0", kd, adr, hs, sniper, entry, clutch1v1, utility, "0", "0", []);
        }
    }
}
