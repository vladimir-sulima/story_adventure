using StoryAdventure.Domain.Entities;

namespace StoryAdventure.Application.Interfaces;

public interface IStoryGenerationService
{
    Task<Story> GenerateStoryOutlineAsync(StoryParameters parameters, CancellationToken cancellationToken = default);
    Task<Chapter> GenerateChapterAsync(Story story, int chapterNumber, CancellationToken cancellationToken = default);
}

public record StoryParameters(
    string Genre,
    string Theme,
    string HeroName,
    string? HeroDescription,
    string Difficulty,
    string StoryLength,
    string? CustomInstructions
);
