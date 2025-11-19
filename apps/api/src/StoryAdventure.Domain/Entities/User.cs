namespace StoryAdventure.Domain.Entities;

public class User
{
    public string Id { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? DisplayName { get; set; }
    public DateTime CreatedAt { get; set; }
    public UserPreferences Preferences { get; set; } = new();
    public SubscriptionTier Subscription { get; set; }
    
    public ICollection<Story> Stories { get; set; } = new List<Story>();
}

public class UserPreferences
{
    public string Theme { get; set; } = "system";
    public bool Notifications { get; set; } = true;
    public string Language { get; set; } = "en";
}

public enum SubscriptionTier
{
    Free,
    Premium,
    Pro
}
