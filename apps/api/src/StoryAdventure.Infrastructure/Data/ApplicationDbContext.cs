using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using StoryAdventure.Domain.Entities;

namespace StoryAdventure.Infrastructure.Data;

public class ApplicationDbContext : IdentityDbContext<User>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Story> Stories => Set<Story>();
    public DbSet<Chapter> Chapters => Set<Chapter>();
    public DbSet<Choice> Choices => Set<Choice>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // Story configuration
        builder.Entity<Story>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.UserId);
            entity.HasIndex(e => e.Status);
            
            entity.HasOne(e => e.User)
                .WithMany(u => u.Stories)
                .HasForeignKey(e => e.UserId);
        });

        // Chapter configuration
        builder.Entity<Chapter>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => new { e.StoryId, e.ChapterNumber }).IsUnique();
            
            entity.HasOne(e => e.Story)
                .WithMany(s => s.Chapters)
                .HasForeignKey(e => e.StoryId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Choice configuration
        builder.Entity<Choice>(entity =>
        {
            entity.HasKey(e => e.Id);
            
            entity.HasOne(e => e.Chapter)
                .WithMany(c => c.Choices)
                .HasForeignKey(e => e.ChapterId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
