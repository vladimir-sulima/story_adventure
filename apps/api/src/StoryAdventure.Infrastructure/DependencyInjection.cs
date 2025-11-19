using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using StoryAdventure.Infrastructure.Data;

namespace StoryAdventure.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseNpgsql(configuration.GetConnectionString("DefaultConnection")));
        
        // Register repositories
        // services.AddScoped<IStoryRepository, StoryRepository>();
        
        // Register AI services
        // services.AddScoped<IStoryGenerationService, GeminiStoryGenerationService>();
        
        return services;
    }
}
