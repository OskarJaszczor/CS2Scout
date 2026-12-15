namespace CS2Scout.Api.Models
{
    public class PlayerRoleDTO
    {
        public string Role { get; set; } = string.Empty;
        public int Attribute { get; set; }

        public PlayerRoleDTO(string role, int attribute)
        {
            Role = role;
            Attribute = attribute;
        }
    }
}