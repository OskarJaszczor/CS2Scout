namespace CS2Scout.Api.Models
{
    public class PlayerDTO
    {
        public string Nickname { get; set; } = string.Empty;
        public string PlayerId { get; set; } = string.Empty;
        public string Avatar { get; set; } = string.Empty;
        public string Country { get; set; } = string.Empty;
        public int Elo { get; set; }
        public int Level { get; set; }

        public PlayerDTO(string nickname, string playerId, string avatar, string country, int elo, int level)
        {
            Nickname = nickname;
            PlayerId = playerId;
            Avatar = avatar;
            Country = country;
            Elo = elo;
            Level = level;
        }
    }
}