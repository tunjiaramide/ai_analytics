# AI Analytics Platform

A modern analytics platform powered by AI, built with Next.js, Prisma, and Tailwind CSS.

## Features

- **Real-time Analytics**: Monitor your website traffic and user engagement in real-time
- **AI-Powered Insights**: Get intelligent insights and recommendations from your data
- **Google Analytics Integration**: Seamlessly connect with Google Analytics for comprehensive data
- **Interactive Dashboards**: Beautiful, responsive dashboards with customizable widgets
- **User Management**: Secure authentication and user preferences

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Lucide React icons
- **Backend**: Next.js API routes
- **Database**: Prisma ORM with SQLite
- **Authentication**: NextAuth.js
- **Charts**: Recharts
- **AI Integration**: Custom AI service with OpenAI

## Project Structure

```
ai_analytics/
├── app/                          # Next.js app directory
│   ├── api/                     # API routes
│   │   ├── auth/               # Authentication endpoints
│   │   ├── analytics/           # Analytics data endpoints
│   │   ├── ai/                  # AI insights endpoints
│   │   └── google/             # Google integration endpoints
│   ├── dashboard/              # Dashboard pages
│   ├── insights/               # Insights pages
│   ├── login/                  # Login page
│   ├── onboarding/             # Onboarding page
│   └── settings/               # Settings page
├── components/                 # Reusable React components
│   ├── dashboard/             # Dashboard-specific components
│   ├── charts/                # Chart components
│   ├── insights/              # Insights components
│   └── ui/                    # UI components (shadcn/ui)
├── lib/                       # Utility libraries
│   ├── auth.ts               # Authentication configuration
│   ├── prisma.ts             # Prisma client setup
│   └── utils.ts              # Utility functions
├── services/                  # Business logic services
│   ├── analytics.service.ts  # Analytics service
│   ├── ai.service.ts         # AI service
│   └── google.service.ts     # Google integration service
├── types/                     # TypeScript type definitions
├── hooks/                     # Custom React hooks
├── prisma/                    # Database schema
└── styles/                    # Global styles
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` with your configuration:
   ```
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

3. **Set up the database**:
   ```bash
   npm run db:push
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## API Endpoints

### Authentication
- `POST /api/auth/[...nextauth]` - NextAuth configuration

### Analytics
- `GET /api/analytics` - Get analytics data
- `GET /api/analytics/traffic` - Get traffic data
- `GET /api/analytics/pageviews` - Get page views data
- `GET /api/analytics/bounce-rate` - Get bounce rate data
- `GET /api/analytics/top-pages` - Get top pages
- `GET /api/analytics/traffic-sources` - Get traffic sources
- `GET /api/analytics/export` - Export data

### AI Insights
- `POST /api/ai` - Generate AI insights
- `GET /api/insights/history` - Get insights history
- `POST /api/insights/:id/dismiss` - Dismiss an insight
- `POST /api/insights/:id/resolve` - Resolve an insight

### Google Integration
- `GET /api/google/properties` - Get Google properties
- `POST /api/google/properties` - Connect to Google property
- `POST /api/google/properties/:id/disconnect` - Disconnect property
- `POST /api/google/properties/:id/test` - Test connection
- `GET /api/google/properties/:id/realtime` - Get real-time data
- `POST /api/google/properties/:id/reports` - Generate custom reports

## Configuration

### Database Configuration
The app uses SQLite by default. To use PostgreSQL or MySQL, update the `DATABASE_URL` in `.env.local` and the Prisma schema.

### Authentication
Configure NextAuth providers in `lib/auth.ts`. Currently supports Google OAuth.

### AI Configuration
AI insights are generated through the `/api/ai` endpoint. You can configure the AI model and parameters in the service.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.