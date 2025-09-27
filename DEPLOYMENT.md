# 🚀 Vercel Deployment Guide

## Quick Deploy (Recommended)

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/ai-quiz-app)

### Option 2: CLI Deploy

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## Environment Setup

### 1. Set Environment Variables in Vercel Dashboard

1. Go to your project in [Vercel Dashboard](https://vercel.com/dashboard)
2. Click on your project → Settings → Environment Variables
3. Add these variables:

| Name | Value | Environment |
|------|-------|-------------|
| `REACT_APP_GEMINI_API_KEY` | Your Gemini API Key | Production, Preview |

### 2. Local Development with Environment Variables

1. Create `.env.local` file:
   ```
   REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
   ```

2. Add to `.gitignore` (already included):
   ```
   .env.local
   .env.production
   ```

## Deployment Commands

```bash
# Preview deployment (staging)
npm run preview

# Production deployment
npm run deploy

# Build locally (for testing)
npm run build
```

## Domain Setup

### Custom Domain
1. Go to Vercel Dashboard → Your Project → Domains
2. Add your custom domain
3. Update DNS settings as instructed

### Vercel Subdomain
- Your app will be available at: `https://your-app-name.vercel.app`

## Performance Optimizations

The `vercel.json` configuration includes:
- Static asset caching (1 year)
- SPA routing support
- Optimized headers

## Troubleshooting

### Common Issues

1. **Build Errors**
   ```bash
   # Test build locally first
   npm run build
   ```

2. **Environment Variables Not Working**
   - Ensure variables start with `REACT_APP_`
   - Check Vercel dashboard settings
   - Redeploy after adding variables

3. **API Key Issues**
   - Verify Gemini API key is valid
   - Check quota limits in Google AI Console

### Debugging

View deployment logs:
1. Vercel Dashboard → Your Project → Functions
2. Click on a deployment to see logs

## Security Notes

- ✅ API keys are stored securely in Vercel
- ✅ HTTPS is enabled by default
- ✅ Environment variables are not exposed to client
- ✅ Build artifacts are optimized and minified

## Monitoring

Vercel provides built-in analytics:
- Performance metrics
- Error tracking  
- User analytics
- Core Web Vitals

Access via: Vercel Dashboard → Your Project → Analytics