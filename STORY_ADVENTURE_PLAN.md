# Story Adventure App - Project Plan

## Overview
An interactive "Choose Your Own Adventure" story application with AI-generated narratives. Users can create custom stories by specifying parameters (heroes, length, difficulty), then play through branching narratives where their choices determine the outcome.

---

## Technology Stack

### Frontend - Web Application
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui or Material-UI
- **State Management**: Zustand or React Context
- **Data Fetching**: React Query (TanStack Query)
- **Form Handling**: React Hook Form + Zod validation
- **Routing**: Next.js App Router
- **Deployment**: Vercel

### Frontend - Mobile Application
- **Framework**: React Native with Expo
- **Language**: TypeScript
- **UI Components**: React Native Paper or NativeBase
- **Navigation**: React Navigation
- **State Management**: Zustand or React Context
- **Data Fetching**: React Query (TanStack Query)
- **Storage**: AsyncStorage or Expo SecureStore
- **Deployment**: EAS (Expo Application Services)

### Shared Layer
- **Package Manager**: npm workspaces or Turborepo
- **Language**: TypeScript
- **Shared Packages**:
  - `@story-adventure/types` - TypeScript interfaces and types
  - `@story-adventure/api` - API client and service layer
  - `@story-adventure/utils` - Common utilities and helpers
  - `@story-adventure/validation` - Zod schemas for validation

### Backend
- **Framework**: ASP.NET Core 8+ Web API
- **Language**: C# 12+
- **Architecture**: Clean Architecture / Onion Architecture
- **ORM**: Entity Framework Core
- **Database (Hybrid Approach)**:
  - **PostgreSQL** (Primary - Relational Data)
    - Users, authentication, profiles (ASP.NET Core Identity)
    - Story metadata, ownership, parameters
    - Subscriptions, billing, transactions
    - Analytics aggregations
    - Advantages: JSONB support, full-text search, superior indexing, open-source, cross-platform, better performance for complex queries, active community
  - **MongoDB/Azure CosmosDB** (Secondary - Document Storage)
    - Chapter content (narrative, choices, story state)
    - User progress and save states
    - Choice history and session data
    - Image generation metadata
    - Advantages: Flexible schema for AI-generated content, horizontal scalability, high read throughput
  - **Redis** (Caching Layer)
    - Active user sessions
    - API rate limiting
    - Temporary story generation state
    - Frequently accessed chapter cache
- **Authentication**: ASP.NET Core Identity + JWT
- **API Documentation**: Swagger/OpenAPI
- **Validation**: FluentValidation
- **Mapping**: AutoMapper
- **Logging**: Serilog
- **Testing**: xUnit, Moq, FluentAssertions
- **Deployment**: Azure App Service or AWS

### AI Integration

#### Text Generation
- **FREE Tier Options (MVP/Training)**:
  - **Google Gemini API** (FREE - 15 requests/min, 1500 requests/day, Gemini 1.5 Flash)
    - Excellent for development and testing
    - Good quality for story generation
    - 1M tokens free per day
  - **Groq API** (FREE - Very fast inference, limited rate)
    - Llama 3.1, Mixtral models
    - Extremely fast response times
    - Good for quick prototyping
  - **Cohere API** (FREE tier - Trial credits)
    - Command model for text generation
    - Limited free usage
  - **Hugging Face Inference API** (FREE - Rate limited)
    - Various open-source models
    - Serverless inference
- **Paid Options (Production)**:
  - **OpenAI API** (GPT-4 Turbo: $0.01/1K input, $0.03/1K output tokens)
    - GPT-3.5-Turbo: $0.0005/1K input, $0.0015/1K output (cheaper alternative)
  - **Anthropic Claude API** (Claude 3.5 Sonnet: $3/1M input, $15/1M output)
    - Excellent for creative writing
  - **Google Gemini Pro** ($0.00025/1K chars after free tier)
- **SDK**: Provider-agnostic .NET SDK wrapper
- **Architecture**: Provider-agnostic design with abstraction layer
  - Use Strategy/Factory pattern to allow switching between AI providers
  - Common interface (e.g., `IStoryGenerationService`) for all providers
  - Configuration-based provider selection (appsettings.json)
  - Easy to add new providers without code changes to business logic
  - A/B testing capability for comparing different models
  - **Start with Google Gemini FREE tier, migrate to paid when needed**
- **Features**:
  - Story generation
  - Choice generation
  - Content consistency checking
  - Content moderation

#### Image Generation (Mandatory for each chapter)
- **FREE Tier Options (MVP/Training)**:
  - **Stability AI (Stable Diffusion)** (FREE - Limited credits on signup)
    - $10 free credits (200-250 images)
    - Then $0.04 per image
  - **Replicate API** (FREE tier - Pay as you go, minimal cost)
    - Stable Diffusion XL, other models
    - ~$0.0023-0.01 per image (very cheap)
  - **Hugging Face Inference API** (FREE - Rate limited)
    - Stable Diffusion models
    - Good for testing
  - **Pollinations.ai** (FREE - Community models)
    - Free API for open-source models
    - Good for prototyping
- **Paid Options (Production)**:
  - **DALL-E 3** (OpenAI) ($0.040-0.080 per image)
    - Highest quality
    - Best consistency
  - **Midjourney API** ($10-60/month subscription if available)
    - Artistic quality
    - Manual workflow currently
  - **Stability AI** ($0.04 per SD XL image)
    - Good balance of quality and cost
  - **Azure AI Image Generation** (DALL-E 3 through Azure)
- **Architecture**: Same provider-agnostic pattern as text generation
  - Common interface (e.g., `IImageGenerationService`)
  - Switchable providers via configuration
  - Fallback mechanism if primary provider fails
  - **Start with Replicate/Pollinations FREE, migrate to Stability AI or DALL-E 3**
- **Features**:
  - Generate chapter illustrations based on narrative context
  - Consistent art style across story
  - Character appearance consistency
  - Scene-appropriate imagery
  - Content safety filtering
- **Storage**: Images stored in Cloudflare R2, Supabase Storage, or AWS S3
- **Optimization**:
  - Image caching for similar scenes
  - Multiple resolution variants (thumbnail, mobile, desktop)
  - Lazy loading for performance
  - Generate images only on first playthrough (cache for replays)

### Database Schema
- **Users**: Authentication, profiles, preferences
- **Stories**: Generated story metadata
- **Chapters**: Story segments with content
- **Choices**: Branching options at each chapter
- **Progress**: User save states and progress tracking
- **Templates**: Story generation templates and prompts

### Development Tools
- **Version Control**: Git + GitHub
- **CI/CD**: GitHub Actions
- **Code Quality**: ESLint, Prettier (frontend), EditorConfig
- **Testing**: Jest, React Testing Library (frontend), xUnit (backend)
- **API Testing**: Postman or Thunder Client
- **Monitoring**: Application Insights or Sentry

### Infrastructure & Hosting

#### Cost-Optimized Setup (Training/MVP Phase)

**FREE Tier Options:**
- **Web Frontend**: Vercel (FREE - Hobby plan, unlimited projects)
- **Mobile**: Expo EAS (FREE - 30 builds/month)
- **Backend API Options**:
  - Railway.app (FREE - $5 credit/month, then $5/month starter)
  - Render.com (FREE tier, sleeps after inactivity)
  - Fly.io (FREE - 3 shared VMs, 3GB storage)
  - Azure App Service (FREE tier - F1, limited resources)
- **PostgreSQL Database**:
  - Supabase (FREE - 500MB, 2GB bandwidth, unlimited API requests)
  - Neon.tech (FREE - 10GB storage, serverless PostgreSQL)
  - Railway.app (FREE tier includes PostgreSQL)
  - ElephantSQL (FREE - 20MB, limited connections)
- **MongoDB/Document Storage**:
  - MongoDB Atlas (FREE - M0 cluster, 512MB storage)
  - Start without document DB, store JSON in PostgreSQL JSONB
- **Redis Cache**:
  - Upstash (FREE - 10,000 commands/day, 256MB)
  - Skip in MVP, add later when needed
- **Image Storage**:
  - Cloudflare R2 (FREE - 10GB storage, no egress fees)
  - Backblaze B2 (FREE - 10GB storage, 1GB/day download)
  - Supabase Storage (FREE - included with database tier)
- **CDN**: Cloudflare (FREE tier - unlimited bandwidth)
- **AI Services**:
  - **Text Generation (MVP - FREE)**:
    - Google Gemini API (FREE - 1M tokens/day, 15 req/min)
    - Groq API (FREE - Fast inference with Llama/Mixtral)
    - Hugging Face Inference API (FREE - Rate limited)
  - **Image Generation (MVP - FREE/Very Cheap)**:
    - Replicate API (~$0.0023-0.01 per image - extremely cheap)
    - Pollinations.ai (FREE - Community models)
    - Stability AI ($10 free credits = 200-250 images)
  - **Upgrade Path (Production)**:
    - OpenAI GPT-3.5-Turbo ($0.0005/1K tokens - very cheap)
    - Stability AI SD XL ($0.04 per image)
  - **Estimated cost**: 
    - **MVP/Training: $0-5/month** (using free tiers)
    - **Light production: $10-30/month** (cheap paid tiers)
    - **Scale: $50-200/month** (premium models)

#### Production-Ready Setup (Post-MVP)
- **Web Frontend**: Vercel Pro ($20/month per user)
- **Mobile**: Expo EAS Production ($29/month)
- **Backend API**: Railway Pro ($20/month) or Azure App Service (B1 ~$13/month)
- **Database**: 
  - Supabase Pro ($25/month) or Neon Scale ($19/month)
  - MongoDB Atlas M10 ($57/month for dedicated cluster)
- **Redis**: Upstash Pro ($10/month) or Redis Cloud ($7/month)
- **Storage**: Cloudflare R2 ($0.015/GB) or AWS S3 ($0.023/GB)
- **Monitoring**: Sentry (FREE for 5K errors/month, then $26/month)

#### Cost Optimization Strategy

**Phase 1: MVP Development (Target: $0-5/month)**
- Use all FREE tiers
- Frontend: Vercel FREE
- Backend: Railway.app or Render.com FREE
- Database: Supabase FREE or Neon.tech FREE
- Storage: Cloudflare R2 FREE (10GB)
- Skip Redis initially (use in-memory caching)
- Skip MongoDB (use PostgreSQL JSONB)
- **AI (100% FREE for MVP)**:
  - Text: Google Gemini API FREE (1M tokens/day)
  - Images: Replicate/Pollinations FREE or Stability AI free credits
- **Total cost: $0/month** (or $0-5 if using cheap image gen)

**Phase 2: Beta Testing (Target: $20-50/month)**
- Keep FREE tiers where possible
- Upgrade database if hitting limits (Supabase Pro $25)
- Add Redis for session management (Upstash FREE or $10)
- Optimize AI prompts to reduce token usage
- Implement aggressive caching

**Phase 3: Production (Target: $100-200/month)**
- Upgrade services based on metrics:
  - If >1000 users: Upgrade database
  - If >10K stories: Add MongoDB for documents
  - If slow performance: Add Redis caching
  - If >100GB images: Optimize storage/CDN
- Monitor costs and scale incrementally

**Cost-Saving Techniques:**
1. **AI Optimization**:
   - Use GPT-3.5-Turbo instead of GPT-4 for MVP ($0.001/1K tokens - 10x cheaper)
   - Cache generated content aggressively
   - Generate images only once per story style, reuse variations
   - Implement prompt engineering to minimize tokens
   - Batch API requests

2. **Database Optimization**:
   - Start with single PostgreSQL (no MongoDB initially)
   - Use JSONB for flexible story data
   - Implement connection pooling
   - Archive old/completed stories to cheaper storage

3. **Infrastructure**:
   - Use serverless where possible (pay per use)
   - Implement CDN caching (reduce bandwidth)
   - Compress images (WebP format, lazy loading)
   - Use FREE monitoring tools (Grafana Cloud FREE tier)

4. **Development**:
   - Local development (Docker for PostgreSQL, Redis)
   - Test with smaller AI models locally
   - Use FREE CI/CD (GitHub Actions - 2000 min/month)

**Migration Path (When to Upgrade):**
- **Database**: When hitting storage/connection limits or need better performance
- **Backend**: When FREE tier sleeps/has cold starts affecting UX
- **Redis**: When session/caching becomes bottleneck
- **MongoDB**: When JSONB queries become slow or complex
- **Storage/CDN**: When bandwidth costs become significant

**Estimated Monthly Costs:**
- **Training/MVP Phase**: $0-5 (100% free tier AI + free hosting)
- **Beta (100 users)**: $20-50 (might need database upgrade)
- **Production (1K users)**: $100-200 (paid AI tiers, better hosting)
- **Scale (10K users)**: $500-1000 (premium services)

---

## Business Logic Requirements

### 1. User Management
- [ ] User registration and authentication
- [ ] User profiles with preferences
- [ ] Guest mode (play without account, limited features)
- [ ] Social login options (Google, Apple)
- [ ] Profile settings (reading speed, theme, font size)

### 2. Story Generation

#### 2.1 Story Parameters
- [ ] **Number of Heroes**: 1-5 main characters
  - User can specify names, traits, roles
  - AI generates personality and backstory
  - Hero relationships affect story dynamics

- [ ] **Story Length**: 
  - Short (5-10 chapters, ~15-20 minutes)
  - Medium (15-25 chapters, ~30-45 minutes)
  - Long (30-50 chapters, ~1-2 hours)
  - Epic (50+ chapters, multiple sessions)

- [ ] **Difficulty Level**:
  - Easy: More forgiving choices, obvious hints, 2-3 choices per chapter
  - Medium: Balanced challenge, some consequences, 3-4 choices
  - Hard: Complex decisions, severe consequences, 4-5 choices
  - Expert: Morally ambiguous, hidden outcomes, time-limited choices

- [ ] **Genre Selection**:
  - Fantasy, Sci-Fi, Mystery, Horror, Romance, Adventure, Historical
  - Genre influences tone, vocabulary, story elements

- [ ] **Age Rating**: 
  - Kids (6-12): Simple vocabulary, positive outcomes
  - Teen (13-17): More complex themes, moderate tension
  - Adult (18+): Mature themes, complex morality

#### 2.2 Generation Process
- [ ] Validate user inputs
- [ ] Generate story outline (main plot points, key decisions)
- [ ] Create initial chapter and 2-3 opening choices
- [ ] Generate subsequent chapters dynamically based on choices
- [ ] Maintain narrative consistency across branches
- [ ] Track story state (inventory, relationships, achievements)
- [ ] Apply content moderation filters
- [ ] Estimate generation time and show progress

### 3. Story Structure

#### 3.1 Chapter System
- [ ] Each chapter contains:
  - Narrative text (200-500 words)
  - Current situation summary
  - Character status/inventory (if applicable)
  - 2-5 choice options
  - AI-generated illustration (mandatory for each chapter)

- [ ] Chapter types:
  - **Standard**: Normal progression
  - **Critical**: Major decision point
  - **Combat/Challenge**: Skill/stat-based outcomes
  - **Checkpoint**: Auto-save point
  - **Ending**: Terminal chapter (success/failure/alternative)

#### 3.2 Choice Mechanics
- [ ] Each choice includes:
  - Description text
  - Optional consequence hints (based on difficulty)
  - Hidden stat requirements
  - Cooldown period (prevent button mashing)

- [ ] Choice effects:
  - Direct outcome (next chapter)
  - Stat changes (if using RPG elements)
  - Relationship impacts
  - Item gain/loss
  - Story flag toggles

#### 3.3 Endings
- [ ] Multiple ending types:
  - Victory/Success
  - Failure/Death
  - Neutral/Alternative
  - Hidden/Secret endings (require specific choices)

- [ ] Ending statistics:
  - Choices made
  - Chapters read
  - Time spent
  - Rarity score (how unique the path was)

### 4. Game State Management
- [ ] **Save System**:
  - Auto-save at each chapter
  - Manual save slots (3-5 per story)
  - Cloud sync across devices
  - Export/import save files

- [ ] **Progress Tracking**:
  - Current chapter
  - Choices history
  - Visited chapters (for replay)
  - Stats/inventory/relationships
  - Time played
  - Achievements unlocked

- [ ] **Replayability**:
  - View decision tree after completion
  - See alternative paths
  - "What if" exploration from checkpoints
  - Achievement hunting

### 5. Story Discovery & Library
- [ ] **User's Library**:
  - Active stories (in-progress)
  - Completed stories
  - Bookmarked/favorite stories
  - Shared stories (if multiplayer feature added)

- [ ] **Story Metadata**:
  - Title and description
  - Generation parameters
  - Creation date
  - Completion status
  - Total playtime
  - Number of endings discovered
  - Thumbnail/cover image

- [ ] **Search & Filter**:
  - By genre, length, difficulty
  - By completion status
  - By rating/favorite
  - Sort by date, playtime, progress

### 6. Content Quality & Moderation
- [ ] **AI Content Validation**:
  - Check for inappropriate content
  - Ensure narrative consistency
  - Validate choice outcomes make sense
  - Prevent plot holes or contradictions

- [ ] **User Feedback**:
  - Report inappropriate content
  - Rate story quality
  - Flag AI errors or inconsistencies
  - Suggest improvements

### 7. Social & Sharing Features (Future)
- [ ] Share story parameters (others can generate similar)
- [ ] Share specific chapters/moments
- [ ] Leaderboards (fastest completion, rarest endings)
- [ ] Community templates
- [ ] Multiplayer co-op stories (vote on choices)

### 8. Monetization Options (Future Consideration)
- [ ] Free tier:
  - Limited stories per month (3-5)
  - Standard generation speed
  - Ads between chapters

- [ ] Premium tier:
  - Unlimited stories
  - Faster generation
  - Priority AI access
  - Exclusive genres/features
  - Download for offline
  - No ads

- [ ] In-app purchases:
  - Story packs/templates
  - Custom illustrations
  - Special genres

### 9. Analytics & Performance
- [ ] Track user behavior:
  - Most popular genres/difficulties
  - Average story length preference
  - Completion rates
  - Drop-off points
  - Choice popularity

- [ ] Monitor AI performance:
  - Generation success rate
  - Average generation time
  - Content moderation flags
  - Error rates

- [ ] System metrics:
  - API response times
  - Database query performance
  - User session duration
  - Crash reports

### 10. Accessibility
- [ ] Text-to-speech for chapters
- [ ] Adjustable font sizes
- [ ] High contrast themes
- [ ] Screen reader support
- [ ] Keyboard navigation (web)
- [ ] Dyslexia-friendly fonts

### 11. Offline Mode
- [ ] Download generated stories for offline reading
- [ ] Queue story generation for when online
- [ ] Sync progress when reconnected
- [ ] Cache recently played stories

---

## Data Models (High-Level)

### User
```typescript
interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
  preferences: UserPreferences;
  subscription: SubscriptionTier;
}
```

### Story
```typescript
interface Story {
  id: string;
  userId: string;
  title: string;
  parameters: StoryParameters;
  currentChapterId: string;
  status: 'generating' | 'active' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}
```

### StoryParameters
```typescript
interface StoryParameters {
  heroes: Hero[];
  length: 'short' | 'medium' | 'long' | 'epic';
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  genre: string;
  ageRating: string;
  customPrompt?: string;
}
```

### Chapter
```typescript
interface Chapter {
  id: string;
  storyId: string;
  chapterNumber: number;
  content: string;
  type: ChapterType;
  choices: Choice[];
  storyState: StoryState;
}
```

### Choice
```typescript
interface Choice {
  id: string;
  text: string;
  nextChapterId: string | null; // null if needs generation
  consequences: Consequence[];
  requiredFlags?: string[];
}
```

---

## Development Phases

### Phase 1: MVP (Minimum Viable Product)
- Basic story generation with OpenAI
- Simple web interface (Next.js)
- User authentication
- Single-player experience
- Save/load functionality
- 3 genres, 2 difficulties, 2 lengths

### Phase 2: Mobile App
- React Native Expo app
- Feature parity with web
- Offline mode
- Push notifications for story ready

### Phase 3: Enhanced Features
- More customization options
- Achievement system
- Story library improvements
- Better AI prompting
- Illustrations generation

### Phase 4: Social & Premium
- Sharing features
- Premium subscription
- Community templates
- Multiplayer stories

---

## Success Metrics
- User retention rate (7-day, 30-day)
- Story completion rate
- Average stories per user
- Generation success rate (>95%)
- User satisfaction score
- App store ratings
- Load times (<3s for chapter generation)

---

## Notes & Future Considerations
- Consider adding RPG elements (stats, inventory, combat)
- Explore partnerships with educational institutions (educational stories)
- Investigate DALL-E integration for chapter illustrations
- Consider voice acting for premium tier
- Explore AR features for mobile (character visualization)
- Translation/localization support
- Accessibility features expansion
