# Notelio Portfolio Website

## Overview

A modern, professional portfolio website for a web developer showcasing web development and AI-powered solutions. The application is a full-stack single-page application designed to attract web development clients with a premium, trustworthy design. It features a React frontend with smooth animations, an Express backend, and email functionality for the contact form.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing (single-page application)
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for page transitions and scroll animations
- **Smooth Scrolling**: react-scroll for navigation between sections
- **State Management**: TanStack React Query for server state and data fetching
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (using tsx for development)
- **API Design**: REST API with typed routes defined in shared/routes.ts
- **Email Service**: Nodemailer configured with Gmail for contact form submissions
- **Build Tool**: Custom build script using esbuild for server bundling and Vite for client

### Page Structure
Single-page layout with section-based navigation:
- Hero (#hero) - Main landing section with CTAs
- About (#about) - Developer introduction
- Skills (#skills) - Technical skills showcase
- Services (#services) - Service offerings
- Projects (#projects) - Portfolio projects
- AI Solutions (#ai-solutions) - AI-related work
- Contact (#contact) - Contact form with email integration

### Data Flow
1. Frontend forms use React Hook Form with Zod schemas from shared/schema.ts
2. API calls made through custom hooks (e.g., use-contact.ts)
3. Backend validates requests using the same Zod schemas
4. Email sent via Nodemailer on successful contact form submission

### Build and Development
- **Development**: `npm run dev` - runs tsx with Vite dev server
- **Production Build**: `npm run build` - builds client with Vite, bundles server with esbuild
- **Database Migrations**: `npm run db:push` - pushes schema changes via Drizzle Kit

## External Dependencies

### Email Service
- **Nodemailer with Gmail**: Requires `EMAIL_USER` and `EMAIL_PASS` environment variables for sending contact form emails

### Database
- **PostgreSQL**: Configured via Drizzle ORM with `DATABASE_URL` environment variable
- **Drizzle ORM**: Schema defined in shared/schema.ts, migrations in /migrations folder
- Note: Current implementation uses MemStorage but database is configured for future use

### UI Dependencies
- **Radix UI**: Comprehensive primitive components for accessibility
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel functionality
- **Vaul**: Drawer component
- **cmdk**: Command menu component

### Environment Variables Required
- `DATABASE_URL` - PostgreSQL connection string
- `EMAIL_USER` - Gmail address for sending emails
- `EMAIL_PASS` - Gmail app password for authentication