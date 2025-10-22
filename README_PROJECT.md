# Unclaimed Funds Finder

An interactive website that helps people in the USA reclaim unclaimed funds through their state's Treasury Office. Built with React, TypeScript, tRPC, and Tailwind CSS.

## Features

### 🔍 State Lookup
- Interactive state selector for all 50 US states + DC
- Direct links to official state treasury unclaimed property offices
- Educational content about unclaimed funds

### 📝 Blog System
- Full-featured blog with admin dashboard
- Create, edit, and publish articles
- Rich text content support (HTML)
- Cover images and excerpts
- Draft and published states

### 📧 Contact Form
- User-friendly contact form
- Automatic owner notifications
- Admin dashboard for managing submissions
- Status tracking (new, read, responded)

### 👤 User Authentication
- Manus OAuth integration
- Role-based access control (admin/user)
- Protected admin routes

### 💳 Payment Ready
- Database schema for Stripe payments
- Payment tracking and history
- Ready for premium service integration

## Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - UI components
- **Wouter** - Routing
- **tRPC** - Type-safe API calls
- **TanStack Query** - Data fetching

### Backend
- **Express 4** - Server framework
- **tRPC 11** - Type-safe API
- **Drizzle ORM** - Database ORM
- **MySQL/TiDB** - Database
- **Manus Auth** - OAuth authentication

### Development
- **Vite 7** - Build tool
- **pnpm** - Package manager
- **ESLint** - Linting
- **TypeScript** - Type checking

## Getting Started

### Prerequisites
- Node.js 22+
- pnpm (or npm/yarn)
- MySQL database (TiDB Cloud recommended)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd unclaimed-funds-finder
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL=mysql://user:password@host:port/database
   JWT_SECRET=your-secret-key
   VITE_APP_ID=your-manus-app-id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://login.manus.im
   OWNER_OPEN_ID=your-manus-user-id
   OWNER_NAME=Your Name
   BUILT_IN_FORGE_API_URL=your-api-url
   BUILT_IN_FORGE_API_KEY=your-api-key
   ```

4. **Push database schema:**
   ```bash
   pnpm db:push
   ```

5. **Start development server:**
   ```bash
   pnpm dev
   ```

6. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
unclaimed-funds-finder/
├── client/                 # Frontend code
│   ├── public/            # Static assets
│   └── src/
│       ├── components/    # React components
│       ├── pages/         # Page components
│       ├── lib/           # Utilities
│       └── App.tsx        # Main app component
├── server/                # Backend code
│   ├── routers.ts        # tRPC routers
│   ├── db.ts             # Database queries
│   └── _core/            # Core server logic
├── drizzle/              # Database schema
│   └── schema.ts         # Table definitions
├── shared/               # Shared types/constants
│   └── state_unclaimed_property_urls.json
└── package.json
```

## Key Files

### Database Schema (`drizzle/schema.ts`)
- `users` - User accounts with role-based access
- `blogPosts` - Blog articles with publish status
- `contactSubmissions` - Contact form submissions
- `payments` - Payment records for Stripe integration

### API Routes (`server/routers.ts`)
- `states.getAll` - Get all state information
- `states.getByCode` - Get specific state data
- `blog.*` - Blog CRUD operations
- `contact.*` - Contact form operations
- `auth.*` - Authentication endpoints

### Pages (`client/src/pages/`)
- `Home.tsx` - Landing page with state lookup
- `About.tsx` - About page
- `Blog.tsx` - Blog listing
- `BlogPost.tsx` - Individual blog post
- `Contact.tsx` - Contact form
- `Dashboard.tsx` - Admin dashboard

## Usage

### For Visitors
1. Select your state from the dropdown
2. Click "Search Now" to visit your state's official website
3. Browse blog articles for educational content
4. Use contact form for questions

### For Admins
1. Log in with admin account
2. Navigate to `/dashboard`
3. Create, edit, or delete blog posts
4. Manage contact form submissions
5. View payment history (when Stripe is integrated)

## Adding Blog Posts

1. Log in as admin
2. Go to Dashboard (`/dashboard`)
3. Click "New Post"
4. Fill in:
   - Title (auto-generates slug)
   - Excerpt (optional)
   - Cover image URL (optional)
   - Content (HTML supported)
   - Published status
5. Click "Create"

## Stripe Integration

The database is ready for Stripe payments. To integrate:

1. **Install Stripe:**
   ```bash
   pnpm add stripe @stripe/stripe-js
   ```

2. **Add environment variables:**
   ```env
   STRIPE_SECRET_KEY=sk_test_...
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

3. **Create payment endpoints** in `server/routers.ts`
4. **Add checkout components** in frontend
5. **Test with Stripe test cards**

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Recommended platforms:**
- ✅ Vercel (recommended)
- ✅ Railway
- ✅ Render
- ⚠️ Replit (requires modifications)

## Database Management

### Push schema changes:
```bash
pnpm db:push
```

### Generate migrations:
```bash
pnpm drizzle-kit generate
```

### Apply migrations:
```bash
pnpm drizzle-kit migrate
```

## Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Push database schema
pnpm db:push

# Lint code
pnpm lint

# Type check
pnpm type-check
```

## Environment Variables

### Required
- `DATABASE_URL` - MySQL connection string
- `JWT_SECRET` - Session secret
- `VITE_APP_ID` - Manus OAuth app ID
- `OAUTH_SERVER_URL` - Manus OAuth server
- `VITE_OAUTH_PORTAL_URL` - Manus login portal
- `OWNER_OPEN_ID` - Owner's Manus ID
- `OWNER_NAME` - Owner's name

### Optional
- `STRIPE_SECRET_KEY` - Stripe secret key
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe public key
- `VITE_ANALYTICS_ENDPOINT` - Analytics endpoint
- `VITE_ANALYTICS_WEBSITE_ID` - Analytics site ID

## Resources

### Official State Resources
- [NAUPA](https://unclaimed.org/) - National Association of Unclaimed Property Administrators
- [MissingMoney.com](https://missingmoney.com/) - Multi-state search
- [USA.gov](https://www.usa.gov/unclaimed-money) - Official government resource

### Development Resources
- [tRPC Documentation](https://trpc.io/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues:
- Use the contact form on the website
- Check the deployment documentation
- Review error logs in your hosting platform

## Acknowledgments

- State unclaimed property data from FDIC and NAUPA
- UI components from shadcn/ui
- Icons from Lucide React
- Fonts from Google Fonts (Inter & Poppins)

