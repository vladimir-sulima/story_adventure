# Deployment Guide

## MVP Deployment (FREE Tier)

### Web Frontend (Vercel)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
cd apps/web
vercel
```

3. Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_API_URL`

### Mobile App (Expo)

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Configure EAS:
```bash
cd apps/mobile
eas build:configure
```

3. Build for iOS/Android:
```bash
eas build --platform ios
eas build --platform android
```

### Backend API (Railway.app)

1. Create account at railway.app

2. Install Railway CLI:
```bash
npm install -g @railway/cli
```

3. Deploy:
```bash
cd apps/api
railway login
railway init
railway up
```

4. Add PostgreSQL service in Railway dashboard

5. Set environment variables

### Database (Supabase)

1. Create account at supabase.com
2. Create new project
3. Copy database connection string
4. Update backend configuration

## Production Deployment

### Azure App Service (Backend)

```bash
# Create resource group
az group create --name story-adventure-rg --location eastus

# Create App Service plan
az appservice plan create --name story-adventure-plan --resource-group story-adventure-rg --sku B1 --is-linux

# Create web app
az webapp create --resource-group story-adventure-rg --plan story-adventure-plan --name story-adventure-api --runtime "DOTNETCORE:8.0"

# Deploy
cd apps/api
dotnet publish -c Release
az webapp deployment source config-zip --resource-group story-adventure-rg --name story-adventure-api --src publish.zip
```

### Environment Variables

**Web:**
- `NEXT_PUBLIC_API_URL`

**Mobile:**
- `EXPO_PUBLIC_API_URL`

**Backend:**
- `ConnectionStrings__DefaultConnection`
- `Jwt__Key`
- `Jwt__Issuer`
- `Jwt__Audience`
- `AI__Gemini__ApiKey`
- `AI__Replicate__ApiToken`
