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
            var player = CreateStats("0", "0", "0", "0");
            var result = _sut.CalculatePlayerRole(player);

            Assert.Equal("All-Rounder", result.role);
            Assert.Equal(50, result.attribute);
        }

        [Theory]
        [InlineData("0.23", "0.10", "0.25", "3.0", "AWPer", 90)]
        [InlineData("0.02", "0.22", "0.36", "4.18", "Entry Fragger", 88)]
        [InlineData("0.03", "0.10", "0.50", "3.5", "Clutcher", 86)]
        [InlineData("0.01", "0.09", "0.28", "6.95", "Utility Support", 90)]
        public void CalculatePlayerRole_WhenPlayerFitsRole_ReturnsExpectedRoleAndScore(
                    string sniper,
                    string entry,
                    string clutch1v1,
                    string utility,
                    string expectedRole,
                    int expectedScore)
        {
            var player = CreateStats(sniper, entry, clutch1v1, utility);

            var result = _sut.CalculatePlayerRole(player);

            Assert.Equal(expectedRole, result.role);
            Assert.Equal(expectedScore, result.attribute);
        }

        [Fact]
        public void CalculatePlayerRole_WhenAttributeLowerThanMiminum_ReturnsMin()
        {
            var player = CreateStats("0.051", "0", "0", "0");
            var result = _sut.CalculatePlayerRole(player);

            Assert.Equal("AWPer", result.role);
            Assert.Equal(1, result.attribute);
        }

        [Fact]
        public void CalculatePlayerRole_WhenAttributeHigherThanMaximum_ReturnsMax()
        {
            var player = CreateStats("1.1", "0", "0", "0");
            var result = _sut.CalculatePlayerRole(player).attribute;

            Assert.Equal(100, result);
        }

        [Fact]
        public void CalculatePlayerRole_WrongApiData_ReturnsDefaultData()
        {
            var wrongPlayer = CreateStats("", "N/A", "abc", null!);
            var result = _sut.CalculatePlayerRole(wrongPlayer);

            Assert.Equal("All-Rounder", result.role);
            Assert.Equal(50, result.attribute);
        }

        private static PlayerStatsDTO CreateStats(string sniper, string entry, string clutch1v1, string utility)
        {

            return new PlayerStatsDTO("0", "0", "0", "0", "0", sniper, entry, clutch1v1, utility, "0", "0", []);
        }
    }
}
