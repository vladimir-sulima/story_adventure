namespace StoryAdventure.Domain.Entities;

public class Story
{
    public Guid Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public StoryStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public int? CurrentChapterNumber { get; set; }
    
    // Navigation properties
    public User? User { get; set; }
    public ICollection<Chapter> Chapters { get; set; } = new List<Chapter>();
}

public enum StoryStatus
{
    InProgress,
    Completed,
    Abandoned
}
