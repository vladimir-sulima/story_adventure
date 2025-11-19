# Infrastructure Layer

This layer contains:
- Database context and configurations
- Repository implementations
- External service implementations (AI, storage, etc.)
- Data migrations

## Migrations

Create a new migration:
```bash
dotnet ef migrations add MigrationName --project src/StoryAdventure.Infrastructure --startup-project src/StoryAdventure.Api
```

Update database:
```bash
dotnet ef database update --project src/StoryAdventure.Infrastructure --startup-project src/StoryAdventure.Api
```
