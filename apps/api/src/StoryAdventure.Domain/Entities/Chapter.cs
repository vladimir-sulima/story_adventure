namespace StoryAdventure.Domain.Entities;

public class Chapter
{
    public Guid Id { get; set; }
    public Guid StoryId { get; set; }
    public int ChapterNumber { get; set; }
    public ChapterType Type { get; set; }
    public string Narrative { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public DateTime CreatedAt { get; set; }
    
    // Navigation properties
    public Story? Story { get; set; }
    public ICollection<Choice> Choices { get; set; } = new List<Choice>();
}

public class Choice
{
    public Guid Id { get; set; }
    public Guid ChapterId { get; set; }
    public string Text { get; set; } = string.Empty;
    public string? Consequence { get; set; }
    
    // Navigation properties
    public Chapter? Chapter { get; set; }
}

public enum ChapterType
{
    Standard,
    Critical,
    Combat,
    Checkpoint,
    Ending
}
