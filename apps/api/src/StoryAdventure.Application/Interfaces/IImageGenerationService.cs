namespace StoryAdventure.Application.Interfaces;

public interface IImageGenerationService
{
    Task<string> GenerateImageAsync(string prompt, CancellationToken cancellationToken = default);
}
