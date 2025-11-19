# Story Adventure - Architectural Plan

## Overview
This document defines the architectural decisions, technology stack, and design patterns for the Story Adventure application. It serves as the single source of truth for technical implementation decisions.

**Last Updated**: November 19, 2025  
**Project Type**: Training/Learning Project → Production  
**Repository Strategy**: Monorepo

---

## Table of Contents
1. [Technology Stack](#technology-stack)
2. [Repository Structure](#repository-structure)
3. [Architecture Patterns](#architecture-patterns)
4. [Database Architecture](#database-architecture)
5. [AI Integration Architecture](#ai-integration-architecture)
6. [API Architecture](#api-architecture)
7. [Frontend Architecture](#frontend-architecture)
8. [Security Architecture](#security-architecture)
9. [Hosting & Infrastructure](#hosting--infrastructure)

---

## Technology Stack

### Frontend - Web Application

**Framework & Core**
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+
- **Runtime**: Node.js 20+

**Styling & UI**
- **CSS Framework**: Tailwind CSS 3+
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Animations**: Framer Motion (optional)

**State Management**
- **Global State**: Zustand 4+ (lightweight, 1KB)
- **Server State**: TanStack Query v5 (React Query)
- **Forms**: React Hook Form + Zod validation

**Routing & Navigation**
- **Routing**: Next.js App Router (built-in)
- **Server Components**: React Server Components for data fetching

**Data Fetching**
- **HTTP Client**: Fetch API (built-in) / Axios
- **Query Library**: TanStack Query (caching, invalidation, optimistic updates)

**Deployment**
- **Platform**: Vercel (FREE tier for MVP)
- **Build**: Next.js build + Static Generation where possible

**Why These Choices:**
- **Next.js 14 App Router**: Latest features, React Server Components, best performance, excellent DX
- **shadcn/ui**: Copy-paste components, full control, no runtime overhead, accessible
- **Zustand**: Simpler than Redux, perfect for small-medium apps, minimal boilerplate
- **TanStack Query**: Industry standard, automatic caching, background refetching, optimistic updates

---

### Frontend - Mobile Application

**Framework & Core**
- **Framework**: React Native with Expo SDK 50+
- **Language**: TypeScript 5+
- **Build System**: Expo Application Services (EAS)

**UI Components**
- **Component Library**: React Native Paper 5+ (Material Design 3)
- **Icons**: React Native Vector Icons
- **Gestures**: React Native Gesture Handler
- **Animations**: React Native Reanimated 3

**Navigation**
- **Navigation**: React Navigation v6 (Native Stack Navigator)
- **Deep Linking**: Expo Linking

**State Management**
- **Global State**: Zustand (shared with web)
- **Server State**: TanStack Query (shared hooks with web)

**Local Storage**
- **Secure Storage**: Expo SecureStore (tokens, sensitive data)
- **General Storage**: AsyncStorage (user preferences, cache)
- **Offline Support**: TanStack Query persistence

**Platform Services**
- **Notifications**: Expo Notifications
- **Updates**: Expo OTA Updates
- **Analytics**: Expo Analytics (optional)

**Deployment**
- **Platform**: Expo EAS (FREE tier - 30 builds/month)
- **Distribution**: TestFlight (iOS), Google Play Internal Testing

**Why These Choices:**
- **Expo**: Faster development, OTA updates, managed workflow, excellent tooling
- **React Native Paper**: Mature, accessible, Material Design, consistent with Google's design language
- **Shared State**: Zustand and TanStack Query work identically on web/mobile
- **EAS**: Free builds, integrated with App Store Connect and Play Console

---

### Shared Layer (Monorepo Packages)

**Package Management**
- **Package Manager**: npm workspaces
- **Build Tool**: Turborepo 1.10+ (caching, parallel builds)
- **Language**: TypeScript 5+

**Shared Packages**

#### `@story-adventure/types`
**Purpose**: Shared TypeScript types, interfaces, and enums
```typescript
// Example exports
export interface User { ... }
export interface Story { ... }
export interface Chapter { ... }
export enum StoryStatus { ... }
export enum DifficultyLevel { ... }
```

#### `@story-adventure/api-client`
**Purpose**: API service functions and React Query hooks
```typescript
// Example exports
export const storyService = { ... }
export const useStories = () => useQuery({ ... })
export const useCreateStory = () => useMutation({ ... })
```

#### `@story-adventure/utils`
**Purpose**: Common utility functions
```typescript
// Example exports
export const formatDate = (date: Date) => { ... }
export const truncateText = (text: string, length: number) => { ... }
export const generateId = () => { ... }
```

#### `@story-adventure/validation`
**Purpose**: Zod schemas for runtime validation
```typescript
// Example exports
export const storyParametersSchema = z.object({ ... })
export const createStorySchema = z.object({ ... })
```

**Why Monorepo:**
- Single source of truth for types across platforms
- DRY principle (write once, use everywhere)
- Easier refactoring with IDE-wide type safety
- Consistent validation logic
- Atomic commits across multiple apps

---

### Backend - ASP.NET Core Web API

**Framework & Core**
- **Framework**: ASP.NET Core 8+ Web API
- **Language**: C# 12+
- **Runtime**: .NET 8 SDK

**Architecture Pattern**
- **Pattern**: Clean Architecture / Onion Architecture
- **Layers**:
  - **API Layer** (`StoryAdventure.Api`): Controllers, middleware, filters, DTOs
  - **Application Layer** (`StoryAdventure.Application`): Use cases, business logic, interfaces
  - **Domain Layer** (`StoryAdventure.Domain`): Entities, value objects, domain logic, aggregates
  - **Infrastructure Layer** (`StoryAdventure.Infrastructure`): Data access, external services, AI clients

**Data Access**
- **ORM**: Entity Framework Core 8+
- **Database Provider**: Npgsql.EntityFrameworkCore.PostgreSQL
- **Migrations**: EF Core Migrations

**Authentication & Authorization**
- **Identity**: ASP.NET Core Identity (user management)
- **Authentication**: JWT Bearer tokens
- **Token Storage**: Secure cookies (web) / SecureStore (mobile)

**API Documentation**
- **OpenAPI/Swagger**: Swashbuckle.AspNetCore
- **Versioning**: ASP.NET Core API Versioning

**Validation**
- **Input Validation**: FluentValidation
- **Model Binding**: Built-in ASP.NET Core validators

**Mapping**
- **Object Mapping**: AutoMapper

**Logging**
- **Structured Logging**: Serilog
- **Sinks**: Console, File, Seq (optional)

**Testing**
- **Unit Testing**: xUnit
- **Mocking**: Moq
- **Assertions**: FluentAssertions
- **Integration Testing**: Testcontainers.NET (real databases in Docker)
- *API testsing*: RestSharp

**HTTP Clients**
- **HTTP**: HttpClient with IHttpClientFactory
- **Resilience**: Polly (retry, circuit breaker, timeout policies)

**Deployment**
- **MVP**: Railway.app (FREE tier)
- **Production**: Azure App Service (B1) or AWS Elastic Beanstalk

**Why ASP.NET Core:**
- Excellent performance (faster than Node.js for CPU-intensive tasks)
- Strong typing and compile-time safety
- Mature ecosystem for enterprise patterns (Clean Architecture, CQRS, etc.)
- Great tooling (Visual Studio, Rider, VS Code)
- Cross-platform and free

---

## Repository Structure

### Monorepo Layout

```
story-adventure/
├── apps/
│   ├── web/                           # Next.js web application
│   │   ├── src/
│   │   │   ├── app/                   # App Router pages
│   │   │   │   ├── (auth)/           # Auth group
│   │   │   │   │   ├── login/
│   │   │   │   │   └── register/
│   │   │   │   ├── (dashboard)/      # Dashboard group
│   │   │   │   │   ├── stories/
│   │   │   │   │   └── profile/
│   │   │   │   ├── story/[id]/       # Dynamic story route
│   │   │   │   ├── layout.tsx        # Root layout
│   │   │   │   └── page.tsx          # Home page
│   │   │   ├── components/           # React components
│   │   │   │   ├── ui/              # shadcn/ui components
│   │   │   │   ├── story/           # Story-specific components
│   │   │   │   └── layout/          # Layout components
│   │   │   ├── lib/                  # Utilities and helpers
│   │   │   │   ├── api.ts           # API client
│   │   │   │   ├── auth.ts          # Auth helpers
│   │   │   │   └── utils.ts         # General utilities
│   │   │   ├── hooks/                # Custom React hooks
│   │   │   ├── store/                # Zustand stores
│   │   │   └── styles/               # Global styles
│   │   ├── public/                   # Static assets
│   │   ├── .env.local                # Environment variables
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── mobile/                        # React Native Expo app
│   │   ├── src/
│   │   │   ├── screens/              # Screen components
│   │   │   │   ├── auth/
│   │   │   │   ├── home/
│   │   │   │   ├── story/
│   │   │   │   └── profile/
│   │   │   ├── components/           # Shared components
│   │   │   │   ├── ui/
│   │   │   │   └── story/
│   │   │   ├── navigation/           # React Navigation setup
│   │   │   │   ├── AppNavigator.tsx
│   │   │   │   └── types.ts
│   │   │   ├── hooks/                # Custom hooks
│   │   │   ├── store/                # Zustand stores
│   │   │   └── lib/                  # Utilities
│   │   ├── assets/                   # Images, fonts, etc.
│   │   ├── app.json                  # Expo configuration
│   │   ├── eas.json                  # EAS Build configuration
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── api/                           # ASP.NET Core Web API
│       ├── src/
│       │   ├── StoryAdventure.Api/           # API Layer
│       │   │   ├── Controllers/
│       │   │   │   ├── AuthController.cs
│       │   │   │   ├── StoriesController.cs
│       │   │   │   ├── ChaptersController.cs
│       │   │   │   └── UsersController.cs
│       │   │   ├── Middleware/
│       │   │   │   ├── ErrorHandlingMiddleware.cs
│       │   │   │   └── RequestLoggingMiddleware.cs
│       │   │   ├── Filters/
│       │   │   ├── DTOs/
│       │   │   ├── Program.cs
│       │   │   ├── appsettings.json
│       │   │   └── appsettings.Development.json
│       │   │
│       │   ├── StoryAdventure.Application/   # Application Layer
│       │   │   ├── UseCases/
│       │   │   │   ├── Stories/
│       │   │   │   │   ├── CreateStory/
│       │   │   │   │   ├── GenerateChapter/
│       │   │   │   │   └── GetStoryById/
│       │   │   │   └── Users/
│       │   │   ├── Interfaces/
│       │   │   │   ├── IStoryGenerationService.cs
│       │   │   │   ├── IImageGenerationService.cs
│       │   │   │   └── IStoryRepository.cs
│       │   │   ├── DTOs/
│       │   │   └── Validators/
│       │   │
│       │   ├── StoryAdventure.Domain/        # Domain Layer
│       │   │   ├── Entities/
│       │   │   │   ├── User.cs
│       │   │   │   ├── Story.cs
│       │   │   │   ├── Chapter.cs
│       │   │   │   └── UserProgress.cs
│       │   │   ├── ValueObjects/
│       │   │   │   ├── StoryParameters.cs
│       │   │   │   ├── StoryState.cs
│       │   │   │   └── Hero.cs
│       │   │   ├── Enums/
│       │   │   │   ├── StoryStatus.cs
│       │   │   │   ├── DifficultyLevel.cs
│       │   │   │   └── StoryLength.cs
│       │   │   └── Interfaces/
│       │   │
│       │   └── StoryAdventure.Infrastructure/ # Infrastructure Layer
│       │       ├── Data/
│       │       │   ├── ApplicationDbContext.cs
│       │       │   ├── Configurations/
│       │       │   └── Migrations/
│       │       ├── Repositories/
│       │       │   ├── StoryRepository.cs
│       │       │   └── UserRepository.cs
│       │       ├── AI/
│       │       │   ├── GeminiStoryGenerationService.cs
│       │       │   ├── OpenAIStoryGenerationService.cs
│       │       │   ├── ReplicateImageGenerationService.cs
│       │       │   └── PromptBuilder.cs
│       │       └── ExternalServices/
│       │           ├── CloudflareR2StorageService.cs
│       │           └── EmailService.cs
│       │
│       ├── tests/
│       │   ├── StoryAdventure.UnitTests/
│       │   │   ├── Application/
│       │   │   ├── Domain/
│       │   │   └── Infrastructure/
│       │   └── StoryAdventure.IntegrationTests/
│       │       ├── Api/
│       │       └── Infrastructure/
│       │
│       └── StoryAdventure.sln
│
├── packages/
│   ├── types/                         # @story-adventure/types
│   │   ├── src/
│   │   │   ├── user.ts
│   │   │   ├── story.ts
│   │   │   ├── chapter.ts
│   │   │   ├── api.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── api-client/                    # @story-adventure/api-client
│   │   ├── src/
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── story.service.ts
│   │   │   │   └── user.service.ts
│   │   │   ├── hooks/
│   │   │   │   ├── useAuth.ts
│   │   │   │   ├── useStories.ts
│   │   │   │   └── useUser.ts
│   │   │   ├── client.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── utils/                         # @story-adventure/utils
│   │   ├── src/
│   │   │   ├── string.ts
│   │   │   ├── date.ts
│   │   │   ├── format.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── validation/                    # @story-adventure/validation
│       ├── src/
│       │   ├── schemas/
│       │   │   ├── auth.schema.ts
│       │   │   ├── story.schema.ts
│       │   │   └── user.schema.ts
│       │   └── index.ts
│       ├── package.json
│       └── tsconfig.json
│
├── docs/
│   ├── STORY_ADVENTURE_PLAN.md        # Original project plan
│   ├── ARCHITECTURAL_PLAN.md          # This file
│   ├── DEVELOPMENT_PLAN.md            # Development workflow and patterns
│   ├── API.md                         # API documentation
│   └── DEPLOYMENT.md                  # Deployment guides
│
├── .github/
│   └── workflows/
│       ├── ci-web.yml                 # Web app CI/CD
│       ├── ci-mobile.yml              # Mobile app CI/CD
│       └── ci-api.yml                 # Backend API CI/CD
│
├── docker/
│   ├── docker-compose.yml             # Local development services
│   └── Dockerfile.api                 # API container
│
├── .gitignore
├── .prettierrc
├── .eslintrc.js
├── package.json                       # Root package.json (workspaces)
├── turbo.json                         # Turborepo configuration
└── README.md
```

---

## Architecture Patterns

### Clean Architecture (Backend)

**Dependency Flow**: API → Application → Domain ← Infrastructure

**Layer Responsibilities**:

#### Domain Layer (Core)
- **Purpose**: Business logic and domain models
- **Dependencies**: None (pure C#)
- **Contains**:
  - Entities (Story, User, Chapter)
  - Value Objects (StoryParameters, StoryState)
  - Domain Services
  - Interfaces (IStoryRepository, IUserRepository)
  - Domain Events

#### Application Layer
- **Purpose**: Use cases and orchestration
- **Dependencies**: Domain layer only
- **Contains**:
  - Use Cases (CreateStoryUseCase, GenerateChapterUseCase)
  - Application Services
  - DTOs (Data Transfer Objects)
  - Validators (FluentValidation)
  - Interfaces for external services (IStoryGenerationService, IImageGenerationService)

#### Infrastructure Layer
- **Purpose**: External concerns and implementation
- **Dependencies**: Domain, Application
- **Contains**:
  - Data Access (EF Core DbContext, Repositories)
  - External Service Implementations (AI services, storage services)
  - Email, SMS, Push Notifications
  - Caching, Logging

#### API Layer
- **Purpose**: HTTP endpoints and request handling
- **Dependencies**: Application, Infrastructure (for DI registration)
- **Contains**:
  - Controllers
  - Middleware
  - Filters
  - Request/Response DTOs
  - Startup configuration

**Benefits**:
- Testability: Core logic isolated from external dependencies
- Maintainability: Clear separation of concerns
- Flexibility: Easy to swap implementations (databases, AI providers)

---

### Component-Based Architecture (Frontend)

**Web (Next.js) Structure**:
```
src/
├── app/                    # Next.js App Router (routes)
├── components/             # Reusable components
│   ├── ui/                # Base UI components (buttons, inputs)
│   ├── features/          # Feature-specific components
│   └── layout/            # Layout components (header, footer)
├── lib/                   # Utilities, helpers, API client
├── hooks/                 # Custom React hooks
└── store/                 # Zustand stores
```

**Mobile (React Native) Structure**:
```
src/
├── screens/               # Screen components (full pages)
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   └── features/         # Feature-specific components
├── navigation/            # Navigation configuration
├── hooks/                 # Custom hooks
├── store/                 # Zustand stores
└── lib/                   # Utilities, API client
```

**Component Patterns**:
- **Atomic Design**: atoms (buttons) → molecules (form fields) → organisms (forms) → templates → pages
- **Container/Presentational**: Separate data fetching from presentation
- **Compound Components**: Related components that work together

---

## Database Architecture

### Hybrid Database Strategy

#### PostgreSQL (Primary - Relational Data)
**Hosting**: Supabase FREE tier (MVP) → Supabase Pro (Production)

**Use Cases**:
- User management and authentication (ASP.NET Core Identity)
- Story metadata (title, parameters, status, ownership)
- User subscriptions and billing
- Analytics and aggregations
- Relational data requiring ACID compliance

**Why PostgreSQL over MS SQL:**
1. **Cost**: Free and open-source (no licensing)
2. **JSONB**: Native, indexable JSON storage
3. **Full-Text Search**: Built-in powerful search
4. **Cross-Platform**: Better Docker/container support
5. **Performance**: Faster for complex queries
6. **Cloud-Native**: Lower costs on all cloud providers

**Schema Design**:
```csharp
// Users (ASP.NET Core Identity)
public class ApplicationUser : IdentityUser
{
    public string? DisplayName { get; set; }
    public DateTime CreatedAt { get; set; }
    public UserPreferences Preferences { get; set; } // JSONB
    public SubscriptionTier Subscription { get; set; }
}

// Stories (Metadata)
public class Story
{
    public Guid Id { get; set; }
    public string UserId { get; set; }
    public string Title { get; set; }
    public StoryParameters Parameters { get; set; } // JSONB
    public StoryStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

// User Progress (Save States)
public class UserProgress
{
    public Guid Id { get; set; }
    public string UserId { get; set; }
    public Guid StoryId { get; set; }
    public string CurrentChapterId { get; set; }
    public int ChapterNumber { get; set; }
    public StoryState State { get; set; } // JSONB
    public DateTime SavedAt { get; set; }
}
```

**EF Core Configuration**:
```csharp
// JSON columns for flexible data
builder.Entity<ApplicationUser>()
    .OwnsOne(u => u.Preferences, prefs => prefs.ToJson());

builder.Entity<Story>()
    .OwnsOne(s => s.Parameters, params => params.ToJson());

// Indexes for performance
builder.Entity<Story>()
    .HasIndex(s => s.UserId);

builder.Entity<Story>()
    .HasIndex(s => s.Status);
```

#### MongoDB (Optional - Document Storage)
**Hosting**: MongoDB Atlas M0 FREE tier → M10 (Production)

**When to Add**: When story content grows large or JSONB queries become slow

**Use Cases** (if added):
- Chapter full content (narrative, choices, story state)
- User progress and save states (frequently updated)
- Choice history and session data
- Image generation metadata

**Schema Design**:
```typescript
interface Chapter {
  _id: ObjectId;
  storyId: string;
  chapterNumber: number;
  type: 'standard' | 'critical' | 'combat' | 'checkpoint' | 'ending';
  content: {
    narrative: string;
    summary: string;
    imageUrl?: string;
  };
  choices: Choice[];
  metadata: {
    generatedAt: Date;
    aiModel: string;
    tokenCount: number;
  };
}
```

**MVP Approach**: Start with PostgreSQL only, add MongoDB later if needed.

#### Redis (Caching Layer)
**Hosting**: Upstash FREE tier (MVP) → Upstash Pro (Production)

**When to Add**: When caching improves performance significantly

**Use Cases**:
- Active user sessions
- API rate limiting
- Temporary story generation state
- Frequently accessed data cache

**MVP Approach**: Skip Redis initially, use in-memory caching.

---

## AI Integration Architecture

### Provider-Agnostic Design Pattern

**Core Principle**: Abstract AI providers behind interfaces to enable easy switching without code changes.

### Interface Design

```csharp
// Text Generation Interface
public interface IStoryGenerationService
{
    Task<StoryOutline> GenerateStoryOutlineAsync(
        StoryParameters parameters, 
        CancellationToken cancellationToken = default);
    
    Task<Chapter> GenerateChapterAsync(
        GenerateChapterRequest request, 
        CancellationToken cancellationToken = default);
    
    Task<List<Choice>> GenerateChoicesAsync(
        string chapterContent, 
        DifficultyLevel difficulty, 
        CancellationToken cancellationToken = default);
}

// Image Generation Interface
public interface IImageGenerationService
{
    Task<ImageResult> GenerateImageAsync(
        GenerateImageRequest request, 
        CancellationToken cancellationToken = default);
}
```

### MVP: Free Tier AI Services

#### Text Generation (FREE)
**Primary Choice**: Google Gemini API
- **Cost**: FREE (1M tokens/day, 15 requests/minute)
- **Model**: Gemini 1.5 Flash
- **SDK**: Google.GenerativeAI NuGet package
- **Quality**: Excellent for story generation

**Implementation**:
```csharp
public class GeminiStoryGenerationService : IStoryGenerationService
{
    private readonly IConfiguration _configuration;
    private readonly HttpClient _httpClient;
    
    public async Task<StoryOutline> GenerateStoryOutlineAsync(
        StoryParameters parameters,
        CancellationToken cancellationToken = default)
    {
        var apiKey = _configuration["AI:Gemini:ApiKey"];
        var prompt = _promptBuilder.BuildOutlinePrompt(parameters);
        
        var request = new
        {
            contents = new[] { new { parts = new[] { new { text = prompt } } } },
            generationConfig = new
            {
                temperature = 0.9,
                maxOutputTokens = 2048
            }
        };
        
        var response = await _httpClient.PostAsJsonAsync(
            $"https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key={apiKey}",
            request,
            cancellationToken
        );
        
        // Parse and return result
    }
}
```

**Alternatives**:
- Groq API (FREE - Fast inference with Llama/Mixtral)
- Hugging Face Inference API (FREE - Rate limited)

#### Image Generation (FREE/Very Cheap)
**Primary Choice**: Replicate API
- **Cost**: ~$0.0023-0.01 per image (extremely cheap)
- **Models**: Stable Diffusion XL
- **SDK**: Replicate .NET client

**Alternative**:
- Pollinations.ai (100% FREE)
- Stability AI ($10 free credits = 200-250 images)

### Production: Paid Tier Services

#### Text Generation
**Budget Option**: OpenAI GPT-3.5-Turbo
- Cost: $0.0005/1K input, $0.0015/1K output
- 10x cheaper than GPT-4

**Premium Option**: Anthropic Claude 3.5 Sonnet
- Cost: $3/1M input, $15/1M output
- Better for creative writing

#### Image Generation
**Budget Option**: Stability AI (SDXL)
- Cost: $0.04 per image

**Premium Option**: DALL-E 3
- Cost: $0.040-0.080 per image
- Highest quality

### Service Registration (Dependency Injection)

```csharp
// Startup.cs / Program.cs
services.AddScoped<GeminiStoryGenerationService>();
services.AddScoped<OpenAIStoryGenerationService>();
services.AddScoped<ReplicateImageGenerationService>();

// Factory pattern for provider selection
services.AddScoped<IStoryGenerationService>(sp =>
{
    var config = sp.GetRequiredService<IConfiguration>();
    var provider = config["AI:TextProvider"]; // "Gemini", "OpenAI", "Claude"
    
    return provider switch
    {
        "Gemini" => sp.GetRequiredService<GeminiStoryGenerationService>(),
        "OpenAI" => sp.GetRequiredService<OpenAIStoryGenerationService>(),
        _ => sp.GetRequiredService<GeminiStoryGenerationService>()
    };
});
```

**Configuration** (appsettings.json):
```json
{
  "AI": {
    "TextProvider": "Gemini",
    "ImageProvider": "Replicate",
    "Gemini": {
      "ApiKey": "your-key",
      "Model": "gemini-1.5-flash"
    },
    "Replicate": {
      "ApiToken": "your-token"
    }
  }
}
```

---

## API Architecture

### RESTful API Design

**Base URL**:
- Development: `http://localhost:5000/api`
- Production: `https://api.storyadventure.com/api`

### Endpoint Structure

#### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/refresh
POST   /api/auth/logout
GET    /api/auth/me
```

#### Stories
```
GET    /api/stories              # List user's stories
POST   /api/stories              # Create new story
GET    /api/stories/{id}         # Get story details
PUT    /api/stories/{id}         # Update story
DELETE /api/stories/{id}         # Delete story
POST   /api/stories/{id}/continue # Generate next chapter
```

#### Chapters
```
GET    /api/stories/{storyId}/chapters/{chapterId}
POST   /api/stories/{storyId}/chapters/{chapterId}/choice
```

#### User Progress
```
GET    /api/progress/stories/{storyId}
POST   /api/progress/stories/{storyId}/save
POST   /api/progress/stories/{storyId}/load/{saveId}
```

### Response Format

**Success**:
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2025-11-19T00:00:00Z",
    "version": "1.0"
  }
}
```

**Error**:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid story parameters",
    "details": [...]
  }
}
```

### Middleware Pipeline

```csharp
app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("AllowFrontend");
app.UseRateLimiter();         // Rate limiting
app.UseAuthentication();       // JWT validation
app.UseAuthorization();        // Policy checks
app.MapControllers();
```

---

## Frontend Architecture

### State Management Strategy

#### Server State (TanStack Query)
**Purpose**: API data, caching, synchronization

```typescript
// Example: Fetch stories
const { data: stories, isLoading } = useQuery({
  queryKey: ['stories'],
  queryFn: storyService.getAll,
  staleTime: 5 * 60 * 1000, // 5 minutes
});

// Example: Create story mutation
const createStory = useMutation({
  mutationFn: storyService.create,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['stories'] });
  },
});
```

#### Client State (Zustand)
**Purpose**: UI state, user preferences, temporary data

```typescript
// Example: Auth store
interface AuthState {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: async (email, password) => {
    const result = await authService.login(email, password);
    set({ user: result.user, token: result.token });
  },
  logout: () => set({ user: null, token: null }),
}));
```

### Routing Strategy

#### Web (Next.js App Router)
```
app/
├── (auth)/
│   ├── login/page.tsx
│   └── register/page.tsx
├── (dashboard)/
│   ├── stories/page.tsx
│   └── profile/page.tsx
├── story/[id]/page.tsx
├── layout.tsx
└── page.tsx
```

#### Mobile (React Navigation)
```typescript
const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Story" component={StoryScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}
```

---

## Security Architecture

### Authentication Flow

1. **User Login**:
   - POST /api/auth/login with credentials
   - API validates credentials
   - Returns JWT access token + refresh token

2. **Token Storage**:
   - **Web**: httpOnly secure cookie
   - **Mobile**: Expo SecureStore

3. **API Requests**:
   - Include JWT in Authorization header
   - API validates token on protected endpoints

4. **Token Refresh**:
   - Use refresh token when access token expires
   - POST /api/auth/refresh

### JWT Configuration

```csharp
services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = configuration["Jwt:Issuer"],
            ValidAudience = configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(configuration["Jwt:Key"]))
        };
    });
```

---

## Hosting & Infrastructure

### MVP Phase (FREE Tier)

**Services**:
- **Web Frontend**: Vercel (FREE)
- **Mobile**: Expo EAS (FREE - 30 builds/month)
- **Backend API**: Railway.app (FREE - $5 credit/month)
- **Database**: Supabase PostgreSQL (FREE - 500MB)
- **Storage**: Cloudflare R2 (FREE - 10GB)
- **AI Text**: Google Gemini (FREE - 1M tokens/day)
- **AI Images**: Replicate (Pay-as-you-go - ~$0.01/image)

**Estimated Cost**: $0-5/month

### Production Phase (Paid Tier)

**Upgrades**:
- **Backend**: Azure App Service B1 ($13/month) or Railway Pro ($20/month)
- **Database**: Supabase Pro ($25/month)
- **Redis**: Upstash Pro ($10/month)
- **MongoDB**: MongoDB Atlas M10 ($57/month) if needed
- **Monitoring**: Sentry ($26/month)

**Estimated Cost**: $100-200/month for 1000 users

---

## Migration Path

### Phase 1 → Phase 2
**Trigger**: >100 users, hitting database limits
- Upgrade Supabase to Pro
- Add Redis caching
- Keep AI on free tier

### Phase 2 → Phase 3
**Trigger**: >1000 users, performance issues
- Upgrade backend hosting
- Add MongoDB for chapter content
- Migrate to paid AI tiers if quality issues

### Phase 3 → Phase 4
**Trigger**: >10K users, scaling issues
- Implement horizontal scaling
- CDN optimization
- Premium AI models
- Advanced monitoring

---

**End of Architectural Plan**
