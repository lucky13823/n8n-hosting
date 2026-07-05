# n8n Hosting - Web Documentation

This directory contains a Next.js-based web documentation site for the n8n-hosting repository, deployed on Vercel with Speed Insights enabled.

## Features

- **Next.js 16**: Modern React framework with App Router
- **Vercel Speed Insights**: Real-time performance monitoring integrated
- **TypeScript**: Full type safety
- **Responsive Design**: Mobile-friendly documentation

## Development

### Prerequisites

- Node.js 18.x or later
- npm, yarn, pnpm, or bun

### Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Vercel Speed Insights

Speed Insights is configured in `app/layout.tsx` and automatically tracks:
- Real User Monitoring (RUM) metrics
- Core Web Vitals (LCP, FID, CLS, FCP, TTFB, INP)
- Page load performance

### Configuration

The `<SpeedInsights />` component is imported from `@vercel/speed-insights/next` and placed in the root layout:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### Viewing Metrics

Once deployed to Vercel:
1. Go to your Vercel dashboard
2. Select your project
3. Navigate to the "Speed Insights" tab
4. Enable Speed Insights if not already enabled
5. Metrics will appear after collecting real user data

## Deployment

### Deploy to Vercel

The easiest way to deploy is using the Vercel CLI:

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments on push.

### Configuration Files

- `vercel.json`: Vercel-specific configuration
- `next.config.js`: Next.js configuration
- `tsconfig.json`: TypeScript configuration

## Project Structure

```
.
├── app/
│   ├── layout.tsx      # Root layout with Speed Insights
│   └── page.tsx        # Home page
├── public/             # Static assets
├── .eslintrc.json      # ESLint configuration
├── .gitignore          # Git ignore rules
├── next.config.js      # Next.js configuration
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── vercel.json         # Vercel deployment config
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Speed Insights](https://vercel.com/docs/speed-insights)
- [n8n Documentation](https://docs.n8n.io/)
