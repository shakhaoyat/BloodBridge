# BloodBridge

A Next.js web application for managing blood donation and fundraising initiatives. Features include user authentication (email, Google OAuth), role-based access (donor, volunteer, admin), a dashboard for personal profile management, donation request handling, fundraising tools, and an admin panel for user management.

## Features

- **Authentication**: Email/password and Google OAuth via `better-auth` with MongoDB persistence.
- **User Management**: Profiles with blood group, district, upazila; admin panel to view and modify user roles and statuses.
- **Donation & Fundraising**: Donation request workflow, Stripe integration for payments, total funds tracking.
- **Responsive UI**: Built with Tailwind CSS and Heroicons, responsive navigation and layout.
- **API Integration**: Calls backend APIs hosted at `localhost:5000` (proxied via `next.config.mjs`).

## Getting Started

1. **Prerequisites**: Node.js (>=18), npm/yarn/pnpm, MongoDB instance.
2. **Install dependencies**: `npm install` (or `yarn` / `pnpm`).
3. **Environment variables**: Create a `.env.local` file with:
   ```dotenv
   MONGODB_URI=mongodb://localhost:27017/BloodBridge
   BETTER_AUTH_SECRET=your_random_32_char_secret
   BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_API_URL=http://localhost:5000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   VERCEL_URL=localhost
   ```
4. **Run development server**: `npm run dev` (or `yarn dev`, `pnpm dev`, `bun dev`). Open http://localhost:3000.

## Scripts

- `npm run dev` – Start development server.
- `npm run build` – Build production bundle.
- `npm start` – Run production server.
- `npm run lint` – Run ESLint.

## API Integration

The frontend proxies API calls to a backend server at `http://localhost:5000` for routes under `/api/donation-requests`, `/api/users`, and `/api/dashboard`. Ensure the backend is running.

## Contributing

Feel free to open issues or submit pull requests. Follow the code style and run lint/typecheck before submitting.

## License

MIT © 2026 BloodBridge.