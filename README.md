# Story Adventure

An AI-powered interactive storytelling platform where users create personalized adventure stories.

## 🏗️ Project Structure

This is a monorepo containing:

- **apps/web** - Next.js web application
- **apps/mobile** - React Native Expo mobile application
- **apps/api** - ASP.NET Core Web API backend
- **packages/** - Shared TypeScript packages

## 📚 Documentation

- [Story Adventure Plan](./STORY_ADVENTURE_PLAN.md) - Original project concept and requirements
- [Architectural Plan](./ARCHITECTURAL_PLAN.md) - Technical architecture and technology stack
- [Development Plan](./DEVELOPMENT_PLAN.md) - Development workflow and patterns
- [API Documentation](./docs/API.md) - API endpoints and usage
- [Deployment Guide](./docs/DEPLOYMENT.md) - Deployment instructions

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- .NET 8 SDK
- PostgreSQL 15+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env.local
cp apps/api/src/StoryAdventure.Api/appsettings.example.json apps/api/src/StoryAdventure.Api/appsettings.Development.json

# Start all applications in development mode
npm run dev
```

### Individual Apps

```bash
# Web app (Next.js)
cd apps/web
npm run dev

# Mobile app (Expo)
cd apps/mobile
npm run start

# Backend API (.NET)
cd apps/api
dotnet run --project src/StoryAdventure.Api
```

## 🛠️ Tech Stack

### Frontend
- **Web**: Next.js 14+, React, TypeScript, Tailwind CSS, shadcn/ui
- **Mobile**: React Native, Expo, TypeScript, React Native Paper

### Backend
- **API**: ASP.NET Core 8, C# 12
- **Database**: PostgreSQL with Entity Framework Core
- **AI**: Google Gemini API (text), Replicate (images)

### Shared
- **Monorepo**: Turborepo with npm workspaces
- **State Management**: Zustand, TanStack Query
- **Validation**: Zod (TypeScript), FluentValidation (C#)

## 📦 Packages

- `@story-adventure/types` - Shared TypeScript types
- `@story-adventure/api-client` - API service functions and hooks
- `@story-adventure/utils` - Common utility functions
- `@story-adventure/validation` - Zod validation schemas

## 🧪 Testing

```bash
# Run all tests
npm run test

# Backend tests (.NET)
cd apps/api
dotnet test
```

## 📝 License

MIT

## 👥 Contributing

This is a learning/training project. Contributions are welcome!
