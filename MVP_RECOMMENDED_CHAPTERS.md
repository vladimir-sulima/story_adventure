# MVP: Recommended Chapters Feature

## Overview
A recommendation system that suggests relevant chapters to users based on their reading history, preferences, and behavior patterns. This feature enhances user engagement and helps users discover content aligned with their interests.

---

## MVP Scope

### Core Functionality
The MVP will focus on **basic recommendation algorithms** and **simple presentation** to validate the feature's value before investing in complex ML models.

---

## 1. Data Collection Requirements

### User Interaction Tracking
- **Chapter Completion**: Track which chapters users finish
- **Reading Time**: Measure time spent on each chapter
- **Story Preferences**: Record story parameters (genre, length, difficulty, age rating)
- **Choice Patterns**: Track user decisions within stories
- **Ratings**: Optional chapter/story ratings (1-5 stars)

### Metadata Requirements
- **Chapter Tags**: Genre, themes, difficulty level, length
- **Story Metadata**: Author, creation date, completion rate, average rating
- **User Profile**: Reading history, preferred genres, activity level

---

## 2. Recommendation Algorithm (MVP)

### Simple Rule-Based System
For MVP, implement a straightforward scoring system:

#### Algorithm Components

**1. Genre Affinity (40% weight)**
```
- Calculate user's top 3 genres from reading history
- Score chapters: +10 for exact match, +5 for related genres
```

**2. Difficulty Match (20% weight)**
```
- Identify user's average completed difficulty level
- Score chapters: +10 for exact match, +5 for ±1 level
```

**3. Popularity Signal (20% weight)**
```
- Score based on completion rates and ratings
- High completion (>70%): +10
- High rating (>4.0): +5
```

**4. Freshness Factor (10% weight)**
```
- Prioritize recently added content
- Last 7 days: +5
- Last 30 days: +3
```

**5. Diversity Bonus (10% weight)**
```
- Slightly boost genres user hasn't tried
- New genre: +3
```

#### Filtering Rules
- **Exclude**: Already read chapters
- **Exclude**: Stories user has abandoned (drop-off without completion)
- **Include**: Only age-appropriate content based on user profile
- **Limit**: Maximum 10-20 recommendations per request

---

## 3. UI/UX Design

### Web Application (Next.js)

#### Dashboard Section
```
┌─────────────────────────────────────┐
│  Recommended for You                │
├─────────────────────────────────────┤
│  [Cover] Story Title                │
│  Genre • Difficulty • 30 min        │
│  "Because you enjoyed Fantasy..."   │
│  ★★★★☆ 4.5 (234 ratings)           │
│  [Start Reading]                    │
├─────────────────────────────────────┤
│  [Cover] Story Title                │
│  ...                                │
└─────────────────────────────────────┘
```

#### Features
- **Horizontal scroll carousel** on dashboard
- **"Why recommended?"** tooltip on hover
- **Quick actions**: Start reading, bookmark, dismiss
- **Refresh recommendations** button
- **View all** link to dedicated recommendations page

### Mobile Application (React Native)

#### Home Screen Section
- **Swipeable cards** for recommendations
- **Similar carousel layout** to web
- **Pull to refresh** gesture
- **Tap for details** interaction

---

## 4. API Endpoints

### GET /api/recommendations
**Purpose**: Fetch personalized chapter recommendations

**Request Parameters**:
```typescript
{
  userId: string;
  limit?: number; // Default: 10, Max: 20
  offset?: number; // For pagination
  excludeGenres?: string[]; // Optional filtering
  includeGenres?: string[]; // Optional filtering
}
```

**Response**:
```typescript
{
  recommendations: [
    {
      storyId: string;
      chapterId: string;
      title: string;
      description: string;
      coverImageUrl: string;
      genre: string[];
      difficulty: string;
      estimatedReadTime: number; // minutes
      rating: number;
      totalRatings: number;
      completionRate: number;
      reason: string; // "Based on your love of Fantasy stories"
      score: number; // Internal relevance score
    }
  ],
  totalCount: number;
  generatedAt: string; // ISO timestamp
}
```

### POST /api/recommendations/feedback
**Purpose**: Track user interactions with recommendations

**Request Body**:
```typescript
{
  userId: string;
  recommendationId: string;
  action: 'clicked' | 'dismissed' | 'bookmarked' | 'started';
  timestamp: string;
}
```

**Response**:
```typescript
{
  success: boolean;
}
```

---

## 5. Database Schema

### Recommendation Interaction Table
```sql
CREATE TABLE recommendation_interactions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  story_id UUID NOT NULL,
  chapter_id UUID,
  recommendation_score DECIMAL(5,2),
  reason TEXT,
  action VARCHAR(50), -- 'clicked', 'dismissed', 'bookmarked', 'started'
  created_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (story_id) REFERENCES stories(id)
);

CREATE INDEX idx_rec_interactions_user ON recommendation_interactions(user_id);
CREATE INDEX idx_rec_interactions_story ON recommendation_interactions(story_id);
```

### User Preference Aggregates (Cached)
```sql
CREATE TABLE user_preferences_cache (
  user_id UUID PRIMARY KEY,
  top_genres JSONB, -- ['Fantasy', 'Sci-Fi', 'Mystery']
  avg_difficulty VARCHAR(20),
  avg_read_time INTEGER, -- minutes
  total_stories_completed INTEGER,
  last_updated TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## 6. Backend Implementation

### Service Layer

**File**: `StoryAdventure.Application/Services/RecommendationService.cs`

```csharp
public interface IRecommendationService
{
    Task<RecommendationResponse> GetRecommendationsAsync(
        Guid userId, 
        int limit = 10, 
        int offset = 0,
        List<string>? includeGenres = null,
        List<string>? excludeGenres = null
    );
    
    Task RecordInteractionAsync(
        Guid userId, 
        Guid storyId, 
        string action
    );
    
    Task RefreshUserPreferencesCacheAsync(Guid userId);
}

public class RecommendationService : IRecommendationService
{
    // Implementation of scoring algorithm
    // Integration with story and user repositories
    // Caching layer for performance
}
```

### Controller

**File**: `StoryAdventure.Api/Controllers/RecommendationsController.cs`

```csharp
[ApiController]
[Route("api/[controller]")]
[Authorize]
public class RecommendationsController : ControllerBase
{
    private readonly IRecommendationService _recommendationService;
    
    [HttpGet]
    public async Task<ActionResult<RecommendationResponse>> GetRecommendations(
        [FromQuery] int limit = 10,
        [FromQuery] int offset = 0,
        [FromQuery] List<string>? includeGenres = null,
        [FromQuery] List<string>? excludeGenres = null
    )
    {
        var userId = User.GetUserId();
        var recommendations = await _recommendationService
            .GetRecommendationsAsync(userId, limit, offset, includeGenres, excludeGenres);
        return Ok(recommendations);
    }
    
    [HttpPost("feedback")]
    public async Task<IActionResult> RecordFeedback(
        [FromBody] RecommendationFeedbackRequest request
    )
    {
        var userId = User.GetUserId();
        await _recommendationService.RecordInteractionAsync(
            userId, 
            request.StoryId, 
            request.Action
        );
        return Ok(new { success = true });
    }
}
```

---

## 7. Frontend Implementation

### API Client Hook

**File**: `packages/api-client/src/hooks/useRecommendations.ts`

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import { recommendationService } from '../services/recommendation.service';

export function useRecommendations(limit = 10) {
  return useQuery({
    queryKey: ['recommendations', limit],
    queryFn: () => recommendationService.getRecommendations({ limit }),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useRecordRecommendationInteraction() {
  return useMutation({
    mutationFn: recommendationService.recordInteraction,
  });
}
```

### React Component (Web)

**File**: `apps/web/src/components/recommendations/RecommendationCarousel.tsx`

```typescript
'use client';

import { useRecommendations, useRecordRecommendationInteraction } from '@story-adventure/api-client';
import { RecommendationCard } from './RecommendationCard';

export function RecommendationCarousel() {
  const { data, isLoading, error, refetch } = useRecommendations(10);
  const recordInteraction = useRecordRecommendationInteraction();

  const handleCardClick = (storyId: string) => {
    recordInteraction.mutate({ storyId, action: 'clicked' });
  };

  if (isLoading) return <CarouselSkeleton />;
  if (error) return <ErrorMessage />;
  if (!data?.recommendations.length) return <EmptyState />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Recommended for You</h2>
        <button onClick={() => refetch()}>Refresh</button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {data.recommendations.map((rec) => (
          <RecommendationCard
            key={rec.storyId}
            recommendation={rec}
            onClick={() => handleCardClick(rec.storyId)}
          />
        ))}
      </div>
    </div>
  );
}
```

---

## 8. Performance Optimization

### Caching Strategy
- **User Preference Cache**: Refresh every 24 hours or after 5 new completions
- **Recommendation Results**: Cache for 5 minutes per user
- **Story Metadata**: Cache frequently accessed data in Redis

### Database Optimization
- **Indexes**: On user_id, genre, difficulty, completion_rate
- **Materialized Views**: For aggregated statistics
- **Batch Queries**: Fetch all recommendation data in 2-3 queries max

### Background Jobs
- **Daily Job**: Recalculate user preference caches
- **Weekly Job**: Update story popularity scores
- **On-demand**: Refresh cache on user request

---

## 9. Analytics & Monitoring

### Key Metrics to Track
- **Click-Through Rate (CTR)**: % of recommendations clicked
- **Start Rate**: % of clicked recommendations that lead to story starts
- **Completion Rate**: % of recommended stories completed
- **Dismissal Rate**: % of recommendations dismissed
- **Time to Engagement**: Time between recommendation and interaction
- **Diversity Score**: Variety of genres in recommendations

### Dashboard Requirements
- Real-time CTR monitoring
- A/B testing framework for algorithm tweaks
- User feedback collection
- Performance metrics (response time, cache hit rate)

---

## 10. Testing Strategy

### Unit Tests
- Test scoring algorithm with various user profiles
- Test filtering logic (age-appropriate, exclusions)
- Test edge cases (new users, inactive users)

### Integration Tests
- Test API endpoints with realistic data
- Test database queries and performance
- Test caching behavior

### User Testing
- **A/B Test**: Rule-based recommendations vs. random
- **User Survey**: "How relevant are these recommendations?"
- **Engagement Metrics**: Track CTR and conversion rates

---

## 11. Rollout Plan

### Phase 1: Internal Testing (Week 1)
- Deploy to staging environment
- Test with synthetic user data
- Validate algorithm performance

### Phase 2: Beta Testing (Week 2-3)
- Enable for 10% of users
- Collect feedback and metrics
- Iterate on algorithm weights

### Phase 3: Full Rollout (Week 4)
- Enable for all users
- Monitor performance closely
- Prepare for future enhancements

---

## 12. Future Enhancements (Post-MVP)

### Machine Learning Integration
- **Collaborative Filtering**: "Users like you also enjoyed..."
- **Content-Based Filtering**: Deep analysis of story themes and writing style
- **Hybrid Model**: Combine multiple approaches
- **Neural Networks**: Advanced pattern recognition

### Advanced Features
- **Personalized Recommendation Pages**: Dedicated UI with filters
- **Daily Digest Emails**: "Your daily story recommendations"
- **Push Notifications**: "New chapter matching your interests"
- **Social Recommendations**: "Your friends are reading..."
- **Contextual Recommendations**: Time of day, device, location-aware

### Enhanced Analytics
- **Recommendation Explainability**: Detailed reasoning for each suggestion
- **User Feedback Loop**: Thumbs up/down on recommendations
- **Multi-Armed Bandit**: Adaptive algorithm selection
- **Cohort Analysis**: Compare recommendation effectiveness across user segments

---

## 13. Success Criteria (MVP)

### Must-Have Metrics (3 months post-launch)
- **CTR**: ≥15% (industry standard for content recommendations)
- **Conversion to Start**: ≥40% of clicks lead to story starts
- **User Satisfaction**: ≥3.5/5 average rating on recommendation relevance
- **Performance**: <200ms API response time (95th percentile)
- **Engagement Lift**: 20% increase in stories started per user

### Nice-to-Have Metrics
- **Diversity Score**: Users explore 3+ genres per month
- **Retention Impact**: 10% improvement in 7-day retention
- **Completion Rate**: 5% higher for recommended vs. non-recommended stories

---

## 14. Resources & Dependencies

### Development Resources
- **Backend Developer**: 2-3 weeks for service implementation
- **Frontend Developer**: 1-2 weeks for UI components
- **Data Engineer**: 1 week for schema and caching setup
- **QA Engineer**: 1 week for testing

### Technical Dependencies
- Existing user activity tracking (Module 5: Progress Tracking)
- Story metadata completeness (Module 4: Story Management)
- Redis for caching
- Analytics infrastructure (Module 12)

### Estimated Timeline: **4-6 weeks** for MVP completion

---

## 15. Risk Mitigation

### Potential Risks
1. **Cold Start Problem**: New users have no history
   - **Solution**: Use popular stories, genre preferences from onboarding

2. **Filter Bubble**: Users only see similar content
   - **Solution**: 10% diversity bonus in algorithm

3. **Low CTR**: Users ignore recommendations
   - **Solution**: A/B test placement, messaging, visuals

4. **Performance Issues**: Slow recommendation generation
   - **Solution**: Aggressive caching, background processing

5. **Data Quality**: Incomplete or incorrect metadata
   - **Solution**: Data validation, fallback to popularity

---

## Conclusion

This MVP focuses on delivering a **simple, effective recommendation system** that validates the feature's value before investing in complex ML infrastructure. The rule-based approach is:
- **Fast to implement** (4-6 weeks)
- **Easy to understand** and debug
- **Performant** with proper caching
- **Good enough** to measure user engagement

Once validated, the system can evolve into a sophisticated ML-powered recommendation engine.
