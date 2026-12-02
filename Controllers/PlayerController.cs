using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using CS2Scout.Api.Models;
using CS2Scout.Api.Services;
using System.Text.Json;
using System.Text;
using Microsoft.Extensions.Caching.Memory;


namespace CS2Scout.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PlayerController : ControllerBase
    {

        private readonly IFaceitService _faceitService;
        private readonly IPlayerRoleService _playerRoleService;
        private readonly IMemoryCache _cache;

        public PlayerController(IFaceitService faceitService, IPlayerRoleService playerRoleService, IMemoryCache cache)
        {
            _faceitService = faceitService;
            _playerRoleService = playerRoleService;
            _cache = cache;
        }

        [HttpGet("{nickname}")]
        public async Task<IActionResult> GetPlayer(string nickname)
        {
            var cacheKey = $"player_{nickname.Trim().ToLowerInvariant()}";
            
            if (_cache.TryGetValue(cacheKey, out object? cachedResponse))
            {
                return Ok(cachedResponse);
            }
            
            var player = await _faceitService.GetPlayerAsync(nickname);

            
            if (player == null)
            {
                return NotFound("Nie znaleziono gracza!");
            }

            var playerStats = await _faceitService.GetPlayerStatsAsync(player.playerId);
            var role = _playerRoleService.CalculatePlayerRole(playerStats);

            var response = new
            {
                Player = player,
                Stats = playerStats,
                Role = role
            };

            _cache.Set(cacheKey, response, TimeSpan.FromMinutes(10));

            return Ok(response);
        }
    }
}
