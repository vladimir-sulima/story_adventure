# Development Workflow Guide

This guide outlines the development workflow and coding standards for the Story Adventure project.

## Getting Started

### Prerequisites
- Node.js 20+
- .NET 8 SDK
- PostgreSQL 15+
- Git

### Initial Setup

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env.local
cp apps/api/.env.example apps/api/.env
```

4. Start development:
```bash
npm run dev
```

## Branch Strategy

- `main` - Production code
- `develop` - Integration branch
- `feature/*` - New features
- `bugfix/*` - Bug fixes

## Commit Convention

Follow Conventional Commits format:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code restructuring
- `test:` - Tests
- `chore:` - Maintenance

## Code Standards

### TypeScript
- Use TypeScript strict mode
- Follow ESLint configuration
- Use Prettier for formatting

### C#
- Follow Microsoft conventions
- Use async/await
- Implement dependency injection

## Testing

### Frontend
```bash
npm run test --workspace=apps/web
```

### Backend
```bash
cd apps/api
dotnet test
```

## Review Process

1. Create feature branch
2. Implement changes
3. Write tests
4. Create pull request
5. Code review
6. Merge to develop

## Troubleshooting

See individual README files in each app directory for specific issues.
