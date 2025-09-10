# Overview

This is a modern car rental business landing page application called "DriveEase" built with React, TypeScript, and Express.js. The application features a responsive, motion-enhanced frontend with glassmorphism design effects, showcasing car rental services with sections for fleet display, customer testimonials, pricing, and booking functionality. The project uses a full-stack architecture with a Node.js backend and is configured for deployment on Replit.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom CSS variables for theming, featuring a dark mode design with glassmorphism effects
- **UI Components**: Comprehensive component library built on Radix UI primitives with shadcn/ui styling patterns
- **Animation**: Framer Motion for page transitions, scroll animations, and interactive hover effects
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Centralized design tokens using CSS custom properties for colors, spacing, and typography

## Backend Architecture
- **Server Framework**: Express.js with TypeScript support
- **Development Server**: Hot module replacement (HMR) using Vite in development mode
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) for user data
- **API Structure**: RESTful API endpoints prefixed with `/api`
- **Request Logging**: Custom middleware for API request/response logging with performance metrics

## Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Definition**: Centralized schema in `shared/schema.ts` with Zod validation
- **User Table**: Basic user entity with id, username, and password fields
- **Migration Management**: Drizzle Kit for database migrations with output to `./migrations`

## Development and Build Configuration
- **TypeScript**: Strict mode enabled with ES modules and modern lib targets
- **Path Aliases**: Configured aliases for clean imports (`@/`, `@shared/`, `@assets/`)
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Development Tools**: Runtime error overlay and Replit-specific development features

## External Dependencies

- **Database**: Neon Database (Postgres) via `@neondatabase/serverless` driver
- **Session Management**: PostgreSQL session store using `connect-pg-simple`
- **UI Component Library**: Radix UI primitives for accessible, unstyled components
- **Animation Library**: Framer Motion for sophisticated animations and gestures
- **Date Handling**: date-fns for date manipulation and formatting
- **Form Handling**: React Hook Form with Hookform resolvers for validation
- **Development Environment**: Replit-specific plugins for cartographer and runtime error handling
- **Fonts**: Google Fonts integration with Inter, DM Sans, Fira Code, and Geist Mono