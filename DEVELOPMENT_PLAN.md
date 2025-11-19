# Story Adventure - Development Plan

## Overview
This document outlines the development workflow, coding patterns, best practices, and deployment strategies for the Story Adventure project. It complements the Architectural Plan with practical implementation guidance.

**Last Updated**: November 19, 2025  
**Project Phase**: Pre-Development → MVP → Production

---

## Table of Contents
1. [Development Environment Setup](#development-environment-setup)
2. [Development Workflow](#development-workflow)
3. [Coding Standards & Patterns](#coding-standards--patterns)
4. [Testing Strategy](#testing-strategy)
5. [Version Control & Git Workflow](#version-control--git-workflow)
6. [CI/CD Pipeline](#cicd-pipeline)
7. [Deployment Strategy](#deployment-strategy)
8. [Monitoring & Logging](#monitoring--logging)
9. [Cost Optimization Strategies](#cost-optimization-strategies)
10. [Development Phases](#development-phases)

---

## Development Environment Setup

### Prerequisites

#### Required Software
```bash
# Node.js and npm
node --version  # v20.x.x or higher
npm --version   # 10.x.x or higher

# .NET SDK
dotnet --version  # 8.0.x or higher

# Docker Desktop
docker --version
docker-compose --version

# Git
git --version

# Optional but recommended
# - Visual Studio Code
# - Rider or Visual Studio (for C# development)
# - Expo Go app (mobile development)
```

#### VS Code Extensions
```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-dotnettools.csharp",
    "ms-dotnettools.csdevkit",
    "expo.vscode-expo-tools",
    "rangav.vscode-thunder-client"
  ]
}
```

### Initial Project Setup

#### 1. Clone and Install Dependencies
```bash
# Clone repository
git clone https://github.com/yourusername/story-adventure.git
cd story-adventure

# Install all dependencies (monorepo)
npm install

# This will install dependencies for:
# - Root workspace
# - apps/web
# - apps/mobile
# - packages/types
# - packages/api-client
# - packages/utils
# - packages/validation
```

#### 2. Environment Variables Setup

**Root `.env`** (for shared config):
```bash
# API Configuration
API_URL=http://localhost:5000/api

# Feature Flags
ENABLE_ANALYTICS=false
ENABLE_MONITORING=false
```

**Web `.env.local`**:
```bash
# Next.js
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=
```

**Mobile `.env`** (managed by app.config.js):
```javascript
export default {
  extra: {
    apiUrl: process.env.API_URL || 'http://localhost:5000/api',
  },
};
```

**API `appsettings.Development.json`**:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=storyadventure;Username=dev;Password=devpassword"
  },
  "Jwt": {
    "Key": "your-super-secret-key-change-in-production",
    "Issuer": "StoryAdventure",
    "Audience": "StoryAdventureUsers",
    "ExpiryMinutes": 60
  },
  "AI": {
    "TextProvider": "Gemini",
    "ImageProvider": "Replicate",
    "Gemini": {
      "ApiKey": "your-gemini-api-key"
    },
    "Replicate": {
      "ApiToken": "your-replicate-token"
    }
  }
}
```

#### 3. Start Local Services (Docker)

**`docker/docker-compose.yml`**:
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: storyadventure-postgres
    environment:
      POSTGRES_DB: storyadventure
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: devpassword
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U dev"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: storyadventure-redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  mongodb:
    image: mongo:7
    container_name: storyadventure-mongo
    environment:
      MONGO_INITDB_ROOT_USERNAME: dev
      MONGO_INITDB_ROOT_PASSWORD: devpassword
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  postgres_data:
  redis_data:
  mongo_data:
```

**Start services**:
```bash
cd docker
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f postgres
```

#### 4. Database Migrations
```bash
cd apps/api

# Add initial migration
dotnet ef migrations add InitialCreate

# Apply migrations
dotnet ef database update

# If using Supabase instead of local PostgreSQL:
# Update connection string in appsettings.Development.json
```

#### 5. Start Development Servers

**Option A: All at once (Turborepo)**
```bash
# From root directory
npm run dev

# This starts:
# - Next.js web app (http://localhost:3000)
# - React Native Metro bundler (http://localhost:8081)
# - ASP.NET Core API (http://localhost:5000)
```

**Option B: Individual apps**
```bash
# Terminal 1: Web app
cd apps/web
npm run dev

# Terminal 2: Mobile app
cd apps/mobile
npm run start

# Terminal 3: API
cd apps/api
dotnet watch run

# Terminal 4: Mobile app on device
# Open Expo Go app and scan QR code
```

---

## Development Workflow

### Package Scripts

**Root `package.json`**:
```json
{
  "name": "story-adventure",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "dev:web": "turbo run dev --filter=web",
    "dev:mobile": "turbo run dev --filter=mobile",
    "dev:api": "cd apps/api && dotnet watch run",
    
    "build": "turbo run build",
    "build:web": "turbo run build --filter=web",
    "build:mobile": "turbo run build --filter=mobile",
    
    "test": "turbo run test",
    "test:watch": "turbo run test:watch",
    
    "lint": "turbo run lint",
    "lint:fix": "turbo run lint --fix",
    
    "format": "prettier --write \"**/*.{ts,tsx,js,jsx,json,md}\"",
    "format:check": "prettier --check \"**/*.{ts,tsx,js,jsx,json,md}\"",
    
    "typecheck": "turbo run typecheck",
    
    "clean": "turbo run clean && rm -rf node_modules",
    
    "docker:up": "cd docker && docker-compose up -d",
    "docker:down": "cd docker && docker-compose down",
    "docker:logs": "cd docker && docker-compose logs -f",
    
    "db:migrate": "cd apps/api && dotnet ef database update",
    "db:migration": "cd apps/api && dotnet ef migrations add",
    "db:reset": "cd apps/api && dotnet ef database drop --force && dotnet ef database update"
  },
  "devDependencies": {
    "turbo": "^1.10.0",
    "prettier": "^3.0.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.0.0",
    "typescript": "^5.0.0"
  }
}
```

**Turborepo `turbo.json`**:
```json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["build"],
      "outputs": ["coverage/**"],
      "inputs": ["src/**", "tests/**"]
    },
    "lint": {
      "dependsOn": ["^build"]
    },
    "typecheck": {
      "dependsOn": ["^build"]
    },
    "clean": {
      "cache": false
    }
  }
}
```

### Daily Development Workflow

#### Starting Development Session
```bash
# 1. Pull latest changes
git pull origin develop

# 2. Install any new dependencies
npm install

# 3. Start Docker services
npm run docker:up

# 4. Apply any new migrations
npm run db:migrate

# 5. Start all dev servers
npm run dev

# 6. Open browser to http://localhost:3000
```

#### Creating New Feature
```bash
# 1. Create feature branch
git checkout -b feature/story-generation

# 2. Make changes

# 3. Run tests
npm run test

# 4. Check linting
npm run lint

# 5. Format code
npm run format

# 6. Type check
npm run typecheck

# 7. Commit changes
git add .
git commit -m "feat(api): add story generation endpoint"

# 8. Push to remote
git push origin feature/story-generation

# 9. Create Pull Request on GitHub
```

---

## Coding Standards & Patterns

### TypeScript/JavaScript (Frontend)

#### Code Style
```typescript
// ✅ Good: Named exports for components
export function StoryCard({ story }: StoryCardProps) {
  return <div>{story.title}</div>;
}

// ✅ Good: Interface for props
interface StoryCardProps {
  story: Story;
  onSelect?: (id: string) => void;
}

// ✅ Good: Destructuring in function parameters
function formatStoryDate({ createdAt, updatedAt }: Story): string {
  return format(updatedAt || createdAt, 'MMM dd, yyyy');
}

// ✅ Good: Async/await with error handling
async function fetchStory(id: string): Promise<Story> {
  try {
    const response = await fetch(`/api/stories/${id}`);
    if (!response.ok) throw new Error('Failed to fetch story');
    return response.json();
  } catch (error) {
    console.error('Error fetching story:', error);
    throw error;
  }
}

// ❌ Bad: Default exports (harder to refactor)
export default function StoryCard() { }

// ❌ Bad: Any type
function processData(data: any) { }

// ❌ Bad: Unhandled promises
fetch('/api/stories').then(r => r.json()); // Missing error handling
```

#### React Patterns

**Custom Hooks**:
```typescript
// useStory.ts
export function useStory(storyId: string) {
  return useQuery({
    queryKey: ['story', storyId],
    queryFn: () => storyService.getById(storyId),
    staleTime: 5 * 60 * 1000,
  });
}

// Usage
function StoryPage({ storyId }: Props) {
  const { data: story, isLoading, error } = useStory(storyId);
  
  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;
  if (!story) return <NotFound />;
  
  return <StoryView story={story} />;
}
```

**Component Composition**:
```typescript
// ✅ Good: Small, composable components
function StoryCard({ story }: StoryCardProps) {
  return (
    <Card>
      <StoryCardHeader story={story} />
      <StoryCardContent story={story} />
      <StoryCardActions story={story} />
    </Card>
  );
}

function StoryCardHeader({ story }: { story: Story }) {
  return (
    <div className="flex items-center justify-between">
      <h3>{story.title}</h3>
      <StoryStatusBadge status={story.status} />
    </div>
  );
}
```

**State Management (Zustand)**:
```typescript
// stores/auth.store.ts
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  
  login: async (email, password) => {
    const { user, token } = await authService.login(email, password);
    set({ user, token, isAuthenticated: true });
  },
  
  logout: () => {
    authService.logout();
    set({ user: null, token: null, isAuthenticated: false });
  },
}));

// Usage in components
function Header() {
  const { user, logout } = useAuthStore();
  
  return (
    <header>
      <span>Welcome, {user?.displayName}</span>
      <button onClick={logout}>Logout</button>
    </header>
  );
}
```

#### ESLint Configuration

**`.eslintrc.js`**:
```javascript
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'next/core-web-vitals',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'react', 'react-hooks'],
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/explicit-function-return-type': 'off',
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
```

**`.prettierrc`**:
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

### C# (Backend)

#### Naming Conventions
```csharp
// ✅ Good: PascalCase for public members
public class StoryService
{
    private readonly IStoryRepository _repository; // Private fields: _camelCase
    
    public async Task<Story> GetStoryAsync(Guid id) // Public methods: PascalCase
    {
        var story = await _repository.FindByIdAsync(id); // Local variables: camelCase
        return story;
    }
}

// ✅ Good: Interfaces start with 'I'
public interface IStoryRepository
{
    Task<Story> FindByIdAsync(Guid id);
    Task<List<Story>> FindByUserIdAsync(string userId);
}

// ✅ Good: Async methods end with 'Async'
public async Task<Story> CreateStoryAsync(CreateStoryRequest request)
{
    // ...
}

// ✅ Good: DTOs/Requests/Responses have descriptive names
public class CreateStoryRequest
{
    public string Title { get; set; }
    public StoryParameters Parameters { get; set; }
}

public class CreateStoryResponse
{
    public Guid Id { get; set; }
    public string Title { get; set; }
    public StoryStatus Status { get; set; }
}
```

#### Clean Architecture Pattern

**Controller (API Layer)**:
```csharp
[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StoriesController : ControllerBase
{
    private readonly IMediator _mediator;
    
    public StoriesController(IMediator mediator)
    {
        _mediator = mediator;
    }
    
    [HttpPost]
    public async Task<ActionResult<CreateStoryResponse>> CreateStory(
        [FromBody] CreateStoryRequest request)
    {
        var command = new CreateStoryCommand
        {
            UserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value,
            Title = request.Title,
            Parameters = request.Parameters
        };
        
        var result = await _mediator.Send(command);
        
        return CreatedAtAction(
            nameof(GetStory),
            new { id = result.Id },
            result
        );
    }
    
    [HttpGet("{id}")]
    public async Task<ActionResult<StoryDto>> GetStory(Guid id)
    {
        var query = new GetStoryByIdQuery { Id = id };
        var result = await _mediator.Send(query);
        
        if (result == null)
            return NotFound();
        
        return Ok(result);
    }
}
```

**Use Case (Application Layer)**:
```csharp
public class CreateStoryCommand : IRequest<CreateStoryResponse>
{
    public string UserId { get; set; }
    public string Title { get; set; }
    public StoryParameters Parameters { get; set; }
}

public class CreateStoryCommandHandler 
    : IRequestHandler<CreateStoryCommand, CreateStoryResponse>
{
    private readonly IStoryRepository _storyRepository;
    private readonly IStoryGenerationService _aiService;
    private readonly IMapper _mapper;
    
    public CreateStoryCommandHandler(
        IStoryRepository storyRepository,
        IStoryGenerationService aiService,
        IMapper mapper)
    {
        _storyRepository = storyRepository;
        _aiService = aiService;
        _mapper = mapper;
    }
    
    public async Task<CreateStoryResponse> Handle(
        CreateStoryCommand request,
        CancellationToken cancellationToken)
    {
        // 1. Create story entity
        var story = new Story
        {
            Id = Guid.NewGuid(),
            UserId = request.UserId,
            Title = request.Title,
            Parameters = request.Parameters,
            Status = StoryStatus.Generating,
            CreatedAt = DateTime.UtcNow
        };
        
        // 2. Save to database
        await _storyRepository.AddAsync(story);
        
        // 3. Start async story generation (background task)
        _ = Task.Run(async () =>
        {
            await GenerateStoryContentAsync(story.Id, cancellationToken);
        }, cancellationToken);
        
        // 4. Return response
        return _mapper.Map<CreateStoryResponse>(story);
    }
    
    private async Task GenerateStoryContentAsync(
        Guid storyId,
        CancellationToken cancellationToken)
    {
        // Implementation...
    }
}
```

**Repository (Infrastructure Layer)**:
```csharp
public class StoryRepository : IStoryRepository
{
    private readonly ApplicationDbContext _context;
    
    public StoryRepository(ApplicationDbContext context)
    {
        _context = context;
    }
    
    public async Task<Story?> FindByIdAsync(Guid id)
    {
        return await _context.Stories
            .Include(s => s.User)
            .FirstOrDefaultAsync(s => s.Id == id);
    }
    
    public async Task<List<Story>> FindByUserIdAsync(string userId)
    {
        return await _context.Stories
            .Where(s => s.UserId == userId)
            .OrderByDescending(s => s.UpdatedAt)
            .AsNoTracking()
            .ToListAsync();
    }
    
    public async Task AddAsync(Story story)
    {
        await _context.Stories.AddAsync(story);
        await _context.SaveChangesAsync();
    }
    
    public async Task UpdateAsync(Story story)
    {
        _context.Stories.Update(story);
        await _context.SaveChangesAsync();
    }
}
```

#### Dependency Injection

**Program.cs**:
```csharp
var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Database
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// Identity
builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<ApplicationDbContext>();

// JWT Authentication
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]))
        };
    });

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "https://storyadventure.vercel.app")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Application services
builder.Services.AddScoped<IStoryRepository, StoryRepository>();
builder.Services.AddScoped<IUserRepository, UserRepository>();

// AI services
builder.Services.AddAIServices(builder.Configuration);

// AutoMapper
builder.Services.AddAutoMapper(typeof(MappingProfile));

// FluentValidation
builder.Services.AddValidatorsFromAssemblyContaining<CreateStoryCommandValidator>();

// Serilog
builder.Host.UseSerilog((context, configuration) =>
    configuration.ReadFrom.Configuration(context.Configuration));

var app = builder.Build();

// Middleware pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowFrontend");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
```

---

## Testing Strategy

### Frontend Testing

#### Unit Tests (Vitest)

**`packages/utils/src/string.test.ts`**:
```typescript
import { describe, it, expect } from 'vitest';
import { truncateText, slugify } from './string';

describe('string utilities', () => {
  describe('truncateText', () => {
    it('should truncate long text', () => {
      const text = 'This is a very long text that needs truncation';
      const result = truncateText(text, 20);
      expect(result).toBe('This is a very long...');
    });
    
    it('should not truncate short text', () => {
      const text = 'Short text';
      const result = truncateText(text, 20);
      expect(result).toBe('Short text');
    });
  });
});
```

#### Component Tests (React Testing Library)

**`apps/web/src/components/StoryCard.test.tsx`**:
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { StoryCard } from './StoryCard';

const mockStory = {
  id: '123',
  title: 'Test Story',
  status: 'active' as const,
  createdAt: new Date('2024-01-01'),
};

describe('StoryCard', () => {
  it('renders story title', () => {
    render(<StoryCard story={mockStory} />);
    expect(screen.getByText('Test Story')).toBeInTheDocument();
  });
  
  it('calls onSelect when clicked', () => {
    const onSelect = vi.fn();
    render(<StoryCard story={mockStory} onSelect={onSelect} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(onSelect).toHaveBeenCalledWith('123');
  });
});
```

### Backend Testing

#### Unit Tests (xUnit)

**`tests/StoryAdventure.UnitTests/Application/CreateStoryCommandHandlerTests.cs`**:
```csharp
public class CreateStoryCommandHandlerTests
{
    private readonly Mock<IStoryRepository> _repositoryMock;
    private readonly Mock<IStoryGenerationService> _aiServiceMock;
    private readonly Mock<IMapper> _mapperMock;
    private readonly CreateStoryCommandHandler _handler;
    
    public CreateStoryCommandHandlerTests()
    {
        _repositoryMock = new Mock<IStoryRepository>();
        _aiServiceMock = new Mock<IStoryGenerationService>();
        _mapperMock = new Mock<IMapper>();
        
        _handler = new CreateStoryCommandHandler(
            _repositoryMock.Object,
            _aiServiceMock.Object,
            _mapperMock.Object
        );
    }
    
    [Fact]
    public async Task Handle_ShouldCreateStory_WhenValidRequest()
    {
        // Arrange
        var command = new CreateStoryCommand
        {
            UserId = "user123",
            Title = "Test Story",
            Parameters = new StoryParameters { /* ... */ }
        };
        
        _repositoryMock
            .Setup(r => r.AddAsync(It.IsAny<Story>()))
            .Returns(Task.CompletedTask);
        
        _mapperMock
            .Setup(m => m.Map<CreateStoryResponse>(It.IsAny<Story>()))
            .Returns(new CreateStoryResponse { Id = Guid.NewGuid() });
        
        // Act
        var result = await _handler.Handle(command, CancellationToken.None);
        
        // Assert
        result.Should().NotBeNull();
        _repositoryMock.Verify(r => r.AddAsync(It.IsAny<Story>()), Times.Once);
    }
}
```

#### Integration Tests (Testcontainers)

**`tests/StoryAdventure.IntegrationTests/StoriesControllerTests.cs`**:
```csharp
public class StoriesControllerTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    
    public StoriesControllerTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }
    
    [Fact]
    public async Task CreateStory_ShouldReturnCreated_WhenValidRequest()
    {
        // Arrange
        var request = new CreateStoryRequest
        {
            Title = "Integration Test Story",
            Parameters = new StoryParameters { /* ... */ }
        };
        
        // Act
        var response = await _client.PostAsJsonAsync("/api/stories", request);
        
        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.Created);
        
        var story = await response.Content.ReadFromJsonAsync<CreateStoryResponse>();
        story.Should().NotBeNull();
        story!.Title.Should().Be("Integration Test Story");
    }
}
```

### Test Coverage Goals

- **Unit Tests**: >80% code coverage
- **Integration Tests**: Critical paths (auth, story creation, chapter generation)
- **E2E Tests**: Core user flows (optional for MVP, add later)

---

## Version Control & Git Workflow

### Branch Strategy

```
main (production-ready)
  ├── develop (integration branch)
  │   ├── feature/story-generation
  │   ├── feature/user-authentication
  │   ├── feature/mobile-ui
  │   └── feature/chapter-images
  └── hotfix/critical-bug
```

### Branch Naming Convention

```bash
# Features
feature/story-generation
feature/user-auth
feature/chapter-navigation

# Bug fixes
fix/story-loading-error
fix/mobile-crash

# Hotfixes (production bugs)
hotfix/security-vulnerability

# Refactoring
refactor/api-structure

# Documentation
docs/api-documentation

# Chores (maintenance)
chore/update-dependencies
```

### Commit Message Convention

**Format**: `<type>(<scope>): <subject>`

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding/updating tests
- `chore`: Maintenance tasks

**Examples**:
```bash
feat(api): add story generation endpoint
fix(web): resolve chapter navigation bug
docs(readme): update setup instructions
test(api): add unit tests for StoryService
refactor(mobile): simplify navigation structure
chore(deps): update Next.js to 14.1.0
```

### Pull Request Workflow

1. **Create Feature Branch**:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/story-generation
   ```

2. **Make Changes and Commit**:
   ```bash
   git add .
   git commit -m "feat(api): add story generation endpoint"
   ```

3. **Push to Remote**:
   ```bash
   git push origin feature/story-generation
   ```

4. **Create Pull Request on GitHub**:
   - Base: `develop`
   - Title: Clear description of changes
   - Description: What, why, how
   - Add reviewers (if team project)

5. **Code Review**:
   - Address feedback
   - Make additional commits
   - Request re-review

6. **Merge**:
   - Squash and merge (clean history)
   - Delete branch after merge

### Git Hooks (Husky)

**`.husky/pre-commit`**:
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# Run linting
npm run lint

# Run type checking
npm run typecheck

# Run tests
npm run test
```

**`.husky/commit-msg`**:
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# Validate commit message format
npx --no -- commitlint --edit "$1"
```

---

## CI/CD Pipeline

### GitHub Actions Workflows

#### Web App CI/CD

**`.github/workflows/ci-web.yml`**:
```yaml
name: Web App CI/CD

on:
  push:
    branches: [main, develop]
    paths:
      - 'apps/web/**'
      - 'packages/**'
  pull_request:
    branches: [main, develop]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Lint
        run: npm run lint --filter=web
      
      - name: Type check
        run: npm run typecheck --filter=web
      
      - name: Run tests
        run: npm run test --filter=web
      
      - name: Build
        run: npm run build --filter=web
        env:
          NEXT_PUBLIC_API_URL: ${{ secrets.API_URL }}
  
  deploy:
    needs: build-and-test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

#### API CI/CD

**`.github/workflows/ci-api.yml`**:
```yaml
name: API CI/CD

on:
  push:
    branches: [main, develop]
    paths:
      - 'apps/api/**'
  pull_request:
    branches: [main, develop]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup .NET
        uses: actions/setup-dotnet@v3
        with:
          dotnet-version: '8.0.x'
      
      - name: Restore dependencies
        run: dotnet restore apps/api
      
      - name: Build
        run: dotnet build apps/api --configuration Release --no-restore
      
      - name: Run tests
        run: dotnet test apps/api --configuration Release --no-build
        env:
          ConnectionStrings__DefaultConnection: "Host=localhost;Database=test;Username=postgres;Password=postgres"
  
  deploy:
    needs: build-and-test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway up --service api
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

---

## Deployment Strategy

### Phase 1: MVP Deployment (FREE Tier)

#### Web Frontend (Vercel)

**Automatic Deployment**:
1. Connect GitHub repository to Vercel
2. Auto-deploys on push to `main`
3. Preview deployments for PRs

**Manual Deployment**:
```bash
cd apps/web
npm install -g vercel
vercel login
vercel --prod
```

**Environment Variables** (Vercel Dashboard):
```
NEXT_PUBLIC_API_URL=https://api.storyadventure.com
```

#### Mobile App (Expo EAS)

**Setup**:
```bash
cd apps/mobile
npm install -g eas-cli
eas login
eas build:configure
```

**Build for Preview**:
```bash
# iOS
eas build --platform ios --profile preview

# Android
eas build --platform android --profile preview
```

**Submit to Stores** (later):
```bash
eas submit --platform ios
eas submit --platform android
```

**`eas.json`**:
```json
{
  "build": {
    "preview": {
      "distribution": "internal"
    },
    "production": {
      "distribution": "store"
    }
  }
}
```

#### Backend API (Railway.app)

**Setup**:
```bash
npm install -g @railway/cli
railway login
railway init
```

**Deploy**:
```bash
cd apps/api
railway up
```

**Environment Variables** (Railway Dashboard):
```
ConnectionStrings__DefaultConnection=postgresql://...
Jwt__Key=your-secret-key
AI__Gemini__ApiKey=your-gemini-key
AI__Replicate__ApiToken=your-replicate-token
```

#### Database (Supabase)

**Setup**:
1. Sign up at supabase.com
2. Create new project
3. Copy connection string
4. Update `appsettings.json`

**Run Migrations**:
```bash
# From local to Supabase
dotnet ef database update --connection "Host=...supabase.co;Database=postgres;..."
```

### Phase 2: Production Deployment

See ARCHITECTURAL_PLAN.md for production infrastructure details.

---

## Monitoring & Logging

### Backend Logging (Serilog)

**Configuration**:
```csharp
Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .MinimumLevel.Override("Microsoft", LogEventLevel.Warning)
    .Enrich.FromLogContext()
    .Enrich.WithProperty("Application", "StoryAdventure.API")
    .Enrich.WithProperty("Environment", Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT"))
    .WriteTo.Console()
    .WriteTo.File("logs/log-.txt", rollingInterval: RollingInterval.Day)
    .CreateLogger();
```

**Usage**:
```csharp
public class StoryService
{
    private readonly ILogger<StoryService> _logger;
    
    public async Task<Story> CreateStoryAsync(CreateStoryRequest request)
    {
        _logger.LogInformation(
            "Creating story for user {UserId} with title {Title}",
            request.UserId,
            request.Title
        );
        
        try
        {
            // Business logic
            return story;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to create story for user {UserId}", request.UserId);
            throw;
        }
    }
}
```

### Frontend Error Tracking

**Sentry Integration** (optional, add later):
```typescript
// apps/web/src/lib/sentry.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

---

## Cost Optimization Strategies

### AI Cost Reduction

#### 1. Content Caching
```csharp
public class CachedStoryGenerationService : IStoryGenerationService
{
    private readonly IStoryGenerationService _inner;
    private readonly IMemoryCache _cache;
    
    public async Task<Chapter> GenerateChapterAsync(
        GenerateChapterRequest request,
        CancellationToken cancellationToken)
    {
        var cacheKey = $"chapter:{request.StoryId}:{request.TargetChapterNumber}";
        
        if (_cache.TryGetValue(cacheKey, out Chapter cachedChapter))
        {
            return cachedChapter;
        }
        
        var chapter = await _inner.GenerateChapterAsync(request, cancellationToken);
        
        _cache.Set(cacheKey, chapter, TimeSpan.FromHours(24));
        
        return chapter;
    }
}
```

#### 2. Prompt Optimization
```csharp
// ✅ Good: Concise, specific prompt
string prompt = $@"
Generate chapter {chapterNumber} of a fantasy story.
Previous: {previousSummary}
Choice: {selectedChoice}
Length: 300 words
Format: JSON
";

// ❌ Bad: Verbose, wasteful prompt
string prompt = $@"
You are a helpful AI assistant that generates creative stories.
Please generate the next chapter in the story.
The previous chapter was: {fullPreviousChapter}
The user selected: {selectedChoice}
Make it engaging and interesting...
[many more unnecessary words]
";
```

#### 3. Usage Tracking
```csharp
public class AIUsageTracker
{
    private readonly ApplicationDbContext _context;
    
    public async Task TrackUsageAsync(
        string provider,
        string operation,
        int tokens,
        decimal cost)
    {
        await _context.AIUsageLogs.AddAsync(new AIUsageLog
        {
            Provider = provider,
            Operation = operation,
            Tokens = tokens,
            Cost = cost,
            Timestamp = DateTime.UtcNow
        });
        
        await _context.SaveChangesAsync();
    }
    
    public async Task<decimal> GetMonthlySpendAsync()
    {
        var startOfMonth = new DateTime(DateTime.UtcNow.Year, DateTime.UtcNow.Month, 1);
        return await _context.AIUsageLogs
            .Where(log => log.Timestamp >= startOfMonth)
            .SumAsync(log => log.Cost);
    }
}
```

### Database Optimization

#### 1. Query Optimization
```csharp
// ✅ Good: Select only needed fields
public async Task<List<StoryListItem>> GetUserStoriesAsync(string userId)
{
    return await _context.Stories
        .Where(s => s.UserId == userId)
        .Select(s => new StoryListItem
        {
            Id = s.Id,
            Title = s.Title,
            Status = s.Status,
            UpdatedAt = s.UpdatedAt
            // Don't load Parameters (JSONB) unless needed
        })
        .AsNoTracking()
        .ToListAsync();
}

// ❌ Bad: Load entire entity with JSONB
public async Task<List<Story>> GetUserStoriesAsync(string userId)
{
    return await _context.Stories
        .Where(s => s.UserId == userId)
        .ToListAsync(); // Loads all JSONB columns
}
```

#### 2. Indexing
```csharp
// Add indexes in OnModelCreating
builder.Entity<Story>()
    .HasIndex(s => s.UserId);

builder.Entity<Story>()
    .HasIndex(s => new { s.UserId, s.Status });

builder.Entity<UserProgress>()
    .HasIndex(p => new { p.UserId, p.StoryId });
```

### Frontend Optimization

#### 1. Image Optimization
```typescript
// Next.js Image component (automatic optimization)
import Image from 'next/image';

<Image
  src={chapter.imageUrl}
  alt={chapter.summary}
  width={800}
  height={600}
  loading="lazy"
  placeholder="blur"
/>
```

#### 2. React Query Caching
```typescript
const { data: stories } = useQuery({
  queryKey: ['stories'],
  queryFn: storyService.getAll,
  staleTime: 5 * 60 * 1000, // 5 minutes
  cacheTime: 30 * 60 * 1000, // 30 minutes
});
```

---

## Development Phases

### Phase 1: MVP (4-6 weeks)

**Goals**:
- Basic functionality
- Free tier services
- Learn and iterate quickly

**Features**:
- User authentication
- Story creation (basic parameters)
- Chapter generation (text only)
- Save/load progress
- Web app only

**Tech Stack**:
- Gemini API (FREE)
- Supabase PostgreSQL (FREE)
- Vercel hosting (FREE)
- Railway API (FREE)

### Phase 2: Beta (2-3 weeks)

**Goals**:
- Add mobile app
- Improve UX
- Gather feedback

**Features**:
- React Native mobile app
- Chapter images (Replicate)
- Better story customization
- Offline mode basics

### Phase 3: Production (4-6 weeks)

**Goals**:
- Polish and optimize
- Prepare for users
- Upgrade services as needed

**Features**:
- Premium AI models
- Advanced story features
- Analytics
- Better error handling
- Monitoring

### Phase 4: Scale (Ongoing)

**Goals**:
- Handle growth
- Add premium features
- Monetization

**Features**:
- Subscriptions
- Social features
- Community templates
- Performance optimization

---

**End of Development Plan**
