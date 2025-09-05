# Mutu Bazar (Event & Marketplace Platform)

A Next.js (App Router) application for managing and promoting events plus a bazar/marketplace module where vendors can register, list products, and visitors can browse and purchase (or reserve) items associated with events.

## Key Features
- Event listing, categorization, and detail pages
- Product catalog tied to events
- Authentication with Google OAuth
- MySQL database via Prisma
- Scalable PrismaClient singleton pattern to avoid hot-reload instantiation issues
- Responsive UI (tailwind css)

## Tech Stack
- Next.js (App Router)
- TypeScript
- Prisma ORM
- MySQL
- (Optional) Prisma Accelerate
- UI Library : Tailwind CSS, Shadcn UI
- Authentication library : NextAuth.js

## Project Structure (excerpt)
```
/app
  /(routes)
/lib
  prisma.ts        // Prisma client (with Accelerate extension)
/app/generated/prisma
  schema outputs
```

## Environment Variables
Create `.env`:
```
DATABASE_URL="mysql://USER:PASS@HOST:3306/project_bazar"
GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"
# NODE_ENV is automatically set by build systems; only add if needed:
# NODE_ENV=production
```

## Database & Prisma
Generate client:
```
npx prisma generate
```
Run migrations (after editing schema):
```
npx prisma migrate dev --name init
```
Production migration:
```
npx prisma migrate deploy
```

## Development
Install:
```
npm install
```
Run:
```
npm run dev
```
Visit: http://localhost:3000

## Production Build
```
npm run build
npm start
```



## Data Model (High-Level)
- User (id, name, email, role)
- Event (id, title, schedule, venue, status)
- Vendor (id, userId, status)
- Product (id, vendorId, eventId, price, stock)
- (Optional) Order / Reservation
(Adjust to match actual schema)

## Deployment
You can deploy on:
- Vercel (recommended for Next.js)
- Docker + Any VPS
- (Optional) Platform with Prisma Accelerate

Ensure:
- Proper DATABASE_URL
- Set production secrets
- Run `prisma migrate deploy` before starting

## Common Issues
- Multiple Prisma clients: solved by singleton pattern in `lib/prisma.ts`
- NODE_ENV confusion: Next sets it automatically on build
- Missing migrations: run `npx prisma migrate dev`
- Google OAuth redirect mismatch: set Authorized redirect URIs in Google Cloud Console

## Roadmap
- Vendor analytics dashboard
- Payment gateway integration
- Order lifecycle management
- Image optimization/storage (e.g. S3)
- Role-based access control refinement

## Contributing
1. Fork
2. Create feature branch
3. Commit descriptive messages
4. Open PR

## License
MIT

## Contact
harismaulanaikhsan44@gmail.com

