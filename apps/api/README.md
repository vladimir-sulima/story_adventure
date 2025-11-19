# ASP.NET Core API

## Getting Started

### Prerequisites
- .NET 8 SDK
- PostgreSQL 15+

### Setup

1. Restore dependencies:
```bash
dotnet restore
```

2. Update database connection string in appsettings.Development.json

3. Run migrations:
```bash
dotnet ef database update --project src/StoryAdventure.Infrastructure --startup-project src/StoryAdventure.Api
```

4. Run the API:
```bash
dotnet run --project src/StoryAdventure.Api
```

The API will be available at http://localhost:5000

### Testing

Run unit tests:
```bash
dotnet test tests/StoryAdventure.UnitTests
```

Run integration tests:
```bash
dotnet test tests/StoryAdventure.IntegrationTests
```

## Project Structure

- **StoryAdventure.Api** - API Layer (Controllers, Middleware)
- **StoryAdventure.Application** - Application Layer (Use Cases, Business Logic)
- **StoryAdventure.Domain** - Domain Layer (Entities, Value Objects)
- **StoryAdventure.Infrastructure** - Infrastructure Layer (Data Access, External Services)
