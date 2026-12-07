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
        [InlineData("0.50", "0","0","0", "AWPer")]
        [InlineData("0", "0.60", "0","0", "Entry Fragger")]
        [InlineData("0","0", "0.80", "0", "Clutcher")]
        [InlineData("0","0","0", "12.0", "Utility Support")]
        public void CalculatePlayerRole_WhenStatsPointsRole_ReturnsProperRole(string sniper, string entry, string clutch1v1, string utility, string expectedRole)
        {
            var player = CreateStats(sniper,entry,clutch1v1,utility);
            var result = _sut.CalculatePlayerRole(player);

            Assert.Equal(expectedRole, result.role);
        }

        [Fact]
        public void CalculatePlayerRole_WhenAttributeLowerThanMiminum_ReturnsMin()
        {
            var player = CreateStats("0.0001", "0", "0", "0");
            var result = _sut.CalculatePlayerRole(player).attribute;

            Assert.Equal(1, result);
        }

        [Fact]
        public void CalculatePlayerRole_WhenAttributeHigherThanMaximum_ReturnsMax()
        {
            var player = CreateStats("1.1", "0", "0", "0");
            var result = _sut.CalculatePlayerRole(player).attribute;

            Assert.Equal(100, result);
        }

        [Fact]
        public void CalculatePlayerRole_WrongApiData_ReturnsDefultData()
        {
            var wrongPlayer = CreateStats("", "N/A", "abc", null!);
            var result = _sut.CalculatePlayerRole(wrongPlayer);

            Assert.Equal("All-Rounder", result.role);
        }

        private static PlayerStatsDTO CreateStats(string sniper, string entry, string clutch1v1, string utility)
        {

            return new PlayerStatsDTO("0", "0", "0", "0", "0", sniper, entry, clutch1v1, utility, "0", "0", []);
        }
    }
}
