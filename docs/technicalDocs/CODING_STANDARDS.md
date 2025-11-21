# Coding Standards & Patterns

**Project**: Story Adventure  
**Last Updated**: November 21, 2025  
**Purpose**: Establish consistent coding patterns, best practices, and style guidelines across the codebase

---

## Table of Contents
1. [TypeScript/JavaScript Standards](#typescriptjavascript-standards)
2. [C# Backend Standards](#c-backend-standards)
3. [Configuration Files](#configuration-files)
4. [Code Review Checklist](#code-review-checklist)

---

## TypeScript/JavaScript Standards

### Code Style

#### Exports and Imports
```typescript
// ✅ Good: Named exports for components
export function StoryCard({ story }: StoryCardProps) {
  return <div>{story.title}</div>;
}

// ✅ Good: Named exports for utilities
export function formatStoryDate(date: Date): string {
  return format(date, 'MMM dd, yyyy');
}

// ❌ Bad: Default exports (harder to refactor)
export default function StoryCard() { }
```

#### Type Safety
```typescript
// ✅ Good: Interface for props
interface StoryCardProps {
  story: Story;
  onSelect?: (id: string) => void;
}

// ✅ Good: Explicit return types for complex functions
function processStoryData(data: RawStoryData): ProcessedStory {
  // ...
}

// ✅ Good: Destructuring in function parameters
function formatStoryDate({ createdAt, updatedAt }: Story): string {
  return format(updatedAt || createdAt, 'MMM dd, yyyy');
}

// ❌ Bad: Any type
function processData(data: any) { }

// ❌ Bad: Implicit any
function processData(data) { }
```

#### Error Handling
```typescript
// ✅ Good: Async/await with proper error handling
async function fetchStory(id: string): Promise<Story> {
  try {
    const response = await fetch(`/api/stories/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch story: ${response.statusText}`);
    }
    return response.json();
  } catch (error) {
    console.error('Error fetching story:', error);
    throw error;
  }
}

// ✅ Good: Type-safe error handling
async function createStory(data: CreateStoryData): Promise<Story> {
  try {
    return await storyService.create(data);
  } catch (error) {
    if (error instanceof ValidationError) {
      // Handle validation errors
    } else if (error instanceof NetworkError) {
      // Handle network errors
    }
    throw error;
  }
}

// ❌ Bad: Unhandled promises
fetch('/api/stories').then(r => r.json()); // Missing error handling

// ❌ Bad: Silent failures
async function fetchStory(id: string) {
  try {
    return await fetch(`/api/stories/${id}`);
  } catch (error) {
    return null; // Silently fails without logging
  }
}
```

---

### React Patterns

#### Custom Hooks

**Pattern: Data Fetching Hooks**
```typescript
// useStory.ts
export function useStory(storyId: string) {
  return useQuery({
    queryKey: ['story', storyId],
    queryFn: () => storyService.getById(storyId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
  });
}

// Usage in components
function StoryPage({ storyId }: Props) {
  const { data: story, isLoading, error } = useStory(storyId);
  
  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;
  if (!story) return <NotFound />;
  
  return <StoryView story={story} />;
}
```

**Pattern: Form Hooks**
```typescript
// useStoryForm.ts
export function useStoryForm(initialData?: Story) {
  const [formData, setFormData] = useState<StoryFormData>(
    initialData || getDefaultFormData()
  );
  const [errors, setErrors] = useState<FormErrors>({});
  
  const validate = (): boolean => {
    const newErrors = storySchema.validate(formData);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    try {
      await storyService.create(formData);
    } catch (error) {
      // Handle error
    }
  };
  
  return { formData, setFormData, errors, handleSubmit };
}
```

#### Component Composition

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

function StoryCardContent({ story }: { story: Story }) {
  return (
    <div className="space-y-2">
      <p className="text-gray-600">{story.description}</p>
      <StoryMetadata story={story} />
    </div>
  );
}

function StoryCardActions({ story }: { story: Story }) {
  const navigate = useNavigate();
  
  return (
    <div className="flex gap-2">
      <Button onClick={() => navigate(`/story/${story.id}`)}>
        Continue
      </Button>
      <Button variant="outline" onClick={() => shareStory(story)}>
        Share
      </Button>
    </div>
  );
}

// ❌ Bad: Monolithic component
function StoryCard({ story }: StoryCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <h3>{story.title}</h3>
        <div className={`badge ${story.status}`}>{story.status}</div>
      </div>
      <div className="space-y-2">
        <p className="text-gray-600">{story.description}</p>
        <div className="text-sm">
          Created: {format(story.createdAt, 'MMM dd, yyyy')}
        </div>
      </div>
      <div className="flex gap-2">
        {/* Many lines of button logic */}
      </div>
    </Card>
  );
}
```

#### State Management (Zustand)

```typescript
// stores/auth.store.ts
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  
  login: async (email, password) => {
    try {
      const { user, token } = await authService.login(email, password);
      set({ user, token, isAuthenticated: true });
      localStorage.setItem('token', token);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },
  
  logout: () => {
    authService.logout();
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  refreshToken: async () => {
    try {
      const { token } = await authService.refresh();
      set({ token });
      localStorage.setItem('token', token);
    } catch (error) {
      get().logout(); // Logout on refresh failure
    }
  },
}));

// Usage in components
function Header() {
  const { user, logout } = useAuthStore();
  
  if (!user) return null;
  
  return (
    <header>
      <span>Welcome, {user.displayName}</span>
      <button onClick={logout}>Logout</button>
    </header>
  );
}
```

---

### ESLint Configuration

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
    // TypeScript
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-non-null-assertion': 'warn',
    
    // React
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    
    // General
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'prefer-const': 'error',
    'no-var': 'error',
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
```

---

### Prettier Configuration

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
  "endOfLine": "lf",
  "bracketSpacing": true,
  "jsxSingleQuote": false
}
```

---

## C# Backend Standards

### Naming Conventions

```csharp
// ✅ Good: PascalCase for public members
public class StoryService
{
    // Private fields: _camelCase with underscore prefix
    private readonly IStoryRepository _repository;
    private readonly ILogger<StoryService> _logger;
    
    // Public methods: PascalCase
    public async Task<Story> GetStoryAsync(Guid id)
    {
        // Local variables: camelCase
        var story = await _repository.FindByIdAsync(id);
        return story;
    }
}

// ✅ Good: Interfaces start with 'I'
public interface IStoryRepository
{
    Task<Story> FindByIdAsync(Guid id);
    Task<List<Story>> FindByUserIdAsync(string userId);
    Task AddAsync(Story story);
    Task UpdateAsync(Story story);
}

// ✅ Good: Async methods end with 'Async'
public async Task<Story> CreateStoryAsync(CreateStoryRequest request)
{
    // Implementation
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
    public DateTime CreatedAt { get; set; }
}

// ✅ Good: Enums are singular
public enum StoryStatus
{
    Draft,
    Generating,
    Active,
    Completed,
    Archived
}
```

---

### Clean Architecture Pattern

#### Controller (API Layer)

**Responsibilities**:
- HTTP request/response handling
- Input validation (basic)
- Authorization checks
- Delegate to application layer via Mediator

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
    
    /// <summary>
    /// Creates a new story
    /// </summary>
    [HttpPost]
    [ProducesResponseType(typeof(CreateStoryResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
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
    
    /// <summary>
    /// Gets a story by ID
    /// </summary>
    [HttpGet("{id}")]
    [ProducesResponseType(typeof(StoryDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<StoryDto>> GetStory(Guid id)
    {
        var query = new GetStoryByIdQuery { Id = id };
        var result = await _mediator.Send(query);
        
        if (result == null)
            return NotFound();
        
        return Ok(result);
    }
    
    /// <summary>
    /// Gets all stories for the authenticated user
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(List<StoryListItemDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<StoryListItemDto>>> GetUserStories()
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        var query = new GetUserStoriesQuery { UserId = userId };
        var result = await _mediator.Send(query);
        
        return Ok(result);
    }
}
```

#### Use Case (Application Layer)

**Responsibilities**:
- Business logic
- Orchestration
- Validation (business rules)
- Transaction management

```csharp
public class CreateStoryCommand : IRequest<CreateStoryResponse>
{
    public string UserId { get; set; }
    public string Title { get; set; }
    public StoryParameters Parameters { get; set; }
}

public class CreateStoryCommandValidator : AbstractValidator<CreateStoryCommand>
{
    public CreateStoryCommandValidator()
    {
        RuleFor(x => x.UserId)
            .NotEmpty()
            .WithMessage("User ID is required");
        
        RuleFor(x => x.Title)
            .NotEmpty()
            .WithMessage("Title is required")
            .MaximumLength(200)
            .WithMessage("Title must not exceed 200 characters");
        
        RuleFor(x => x.Parameters)
            .NotNull()
            .WithMessage("Story parameters are required");
    }
}

public class CreateStoryCommandHandler 
    : IRequestHandler<CreateStoryCommand, CreateStoryResponse>
{
    private readonly IStoryRepository _storyRepository;
    private readonly IStoryGenerationService _aiService;
    private readonly IMapper _mapper;
    private readonly ILogger<CreateStoryCommandHandler> _logger;
    
    public CreateStoryCommandHandler(
        IStoryRepository storyRepository,
        IStoryGenerationService aiService,
        IMapper mapper,
        ILogger<CreateStoryCommandHandler> logger)
    {
        _storyRepository = storyRepository;
        _aiService = aiService;
        _mapper = mapper;
        _logger = logger;
    }
    
    public async Task<CreateStoryResponse> Handle(
        CreateStoryCommand request,
        CancellationToken cancellationToken)
    {
        _logger.LogInformation(
            "Creating story for user {UserId} with title {Title}",
            request.UserId,
            request.Title
        );
        
        // 1. Create story entity
        var story = new Story
        {
            Id = Guid.NewGuid(),
            UserId = request.UserId,
            Title = request.Title,
            Parameters = request.Parameters,
            Status = StoryStatus.Generating,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        
        // 2. Save to database
        await _storyRepository.AddAsync(story);
        
        _logger.LogInformation("Story {StoryId} created successfully", story.Id);
        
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
        try
        {
            _logger.LogInformation("Starting story generation for {StoryId}", storyId);
            
            // Generate story content using AI service
            await _aiService.GenerateStoryAsync(storyId, cancellationToken);
            
            _logger.LogInformation("Story generation completed for {StoryId}", storyId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to generate story for {StoryId}", storyId);
            
            // Update story status to failed
            var story = await _storyRepository.FindByIdAsync(storyId);
            if (story != null)
            {
                story.Status = StoryStatus.Failed;
                await _storyRepository.UpdateAsync(story);
            }
        }
    }
}
```

#### Repository (Infrastructure Layer)

**Responsibilities**:
- Data access
- Database queries
- Entity mapping

```csharp
public class StoryRepository : IStoryRepository
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<StoryRepository> _logger;
    
    public StoryRepository(
        ApplicationDbContext context,
        ILogger<StoryRepository> logger)
    {
        _context = context;
        _logger = logger;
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
    
    public async Task<PaginatedList<Story>> GetPaginatedAsync(
        string userId,
        int pageNumber,
        int pageSize)
    {
        var query = _context.Stories
            .Where(s => s.UserId == userId)
            .OrderByDescending(s => s.UpdatedAt);
        
        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();
        
        return new PaginatedList<Story>(items, totalCount, pageNumber, pageSize);
    }
    
    public async Task AddAsync(Story story)
    {
        await _context.Stories.AddAsync(story);
        await _context.SaveChangesAsync();
        
        _logger.LogInformation("Story {StoryId} added to database", story.Id);
    }
    
    public async Task UpdateAsync(Story story)
    {
        story.UpdatedAt = DateTime.UtcNow;
        _context.Stories.Update(story);
        await _context.SaveChangesAsync();
        
        _logger.LogInformation("Story {StoryId} updated in database", story.Id);
    }
    
    public async Task DeleteAsync(Guid id)
    {
        var story = await FindByIdAsync(id);
        if (story != null)
        {
            _context.Stories.Remove(story);
            await _context.SaveChangesAsync();
            
            _logger.LogInformation("Story {StoryId} deleted from database", id);
        }
    }
}
```

---

### Dependency Injection

**Program.cs Setup**:
```csharp
var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Story Adventure API",
        Version = "v1",
        Description = "Interactive storytelling platform API"
    });
    
    // Include XML comments
    var xmlFile = $"{Assembly.GetExecutingAssembly().GetName().Name}.xml";
    var xmlPath = Path.Combine(AppContext.BaseDirectory, xmlFile);
    c.IncludeXmlComments(xmlPath);
});

// Database
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        b => b.MigrationsAssembly("StoryAdventure.Infrastructure")
    ));

// Identity
builder.Services.AddIdentity<ApplicationUser, IdentityRole>(options =>
{
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireNonAlphanumeric = true;
    options.Password.RequiredLength = 8;
    options.User.RequireUniqueEmail = true;
})
.AddEntityFrameworkStores<ApplicationDbContext>()
.AddDefaultTokenProviders();

// JWT Authentication
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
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
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"])
        ),
        ClockSkew = TimeSpan.Zero
    };
});

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(
            "http://localhost:3000",
            "https://storyadventure.vercel.app"
        )
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials();
    });
});

// Application services (from Infrastructure layer)
builder.Services.AddScoped<IStoryRepository, StoryRepository>();
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IChapterRepository, ChapterRepository>();

// AI services
builder.Services.AddAIServices(builder.Configuration);

// MediatR
builder.Services.AddMediatR(cfg => 
    cfg.RegisterServicesFromAssembly(typeof(CreateStoryCommand).Assembly));

// AutoMapper
builder.Services.AddAutoMapper(typeof(MappingProfile));

// FluentValidation
builder.Services.AddValidatorsFromAssemblyContaining<CreateStoryCommandValidator>();

// Serilog
builder.Host.UseSerilog((context, configuration) =>
    configuration.ReadFrom.Configuration(context.Configuration));

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowFrontend");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
```

---

## Configuration Files

### TypeScript Configuration

**`tsconfig.json`** (Web/Mobile):
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "incremental": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/types/*": ["./src/types/*"]
    }
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}
```

**`tsconfig.json`** (Packages):
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "declaration": true,
    "declarationMap": true,
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

---

## Code Review Checklist

### TypeScript/React
- [ ] No `any` types (or properly justified)
- [ ] Named exports used for components and utilities
- [ ] Proper error handling in async functions
- [ ] Components are small and focused
- [ ] Custom hooks follow React hooks rules
- [ ] State management is appropriate (local vs global)
- [ ] No console.log statements (use proper logging)
- [ ] Proper TypeScript types/interfaces
- [ ] ESLint warnings addressed
- [ ] Tests added for new functionality

### C# Backend
- [ ] Follow Clean Architecture layers (API → Application → Infrastructure)
- [ ] Async methods end with `Async`
- [ ] Proper dependency injection
- [ ] Validation implemented (FluentValidation)
- [ ] Error handling and logging
- [ ] Repository pattern used for data access
- [ ] No business logic in controllers
- [ ] Proper HTTP status codes
- [ ] API documentation (XML comments)
- [ ] Unit tests for business logic

### General
- [ ] Code follows existing patterns
- [ ] No commented-out code
- [ ] Meaningful variable/function names
- [ ] No magic numbers/strings (use constants)
- [ ] Documentation for complex logic
- [ ] Performance considerations addressed
- [ ] Security considerations (auth, validation, sanitization)

---

**End of Coding Standards**
