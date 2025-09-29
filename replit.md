# Overview

SimpleShop is a full-stack e-commerce web application built with React frontend and Express.js backend. The application allows users to browse products, add items to a shopping cart, and complete purchases through a streamlined checkout process. The project uses a modern tech stack with TypeScript throughout, shadcn/ui components for the UI, and includes PWA capabilities for offline functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Local Storage**: Custom cart storage utility for persisting cart data between sessions
- **PWA Support**: Service worker and manifest.json for offline capabilities and app-like experience

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Development**: Hot reloading with Vite middleware integration for seamless development experience
- **Static Serving**: Serves built React app in production with fallback routing

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM with connection to Neon Database
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing with seeded product data
- **Storage Interface**: Abstract storage interface allowing easy switching between implementations

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Security**: CORS handling and request logging middleware
- **Cookie Configuration**: Secure session cookies with proper expiration settings

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Drizzle ORM**: Type-safe database interactions with PostgreSQL dialect

### UI and Styling
- **Radix UI**: Comprehensive set of accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design system variables
- **Lucide React**: Icon library for consistent iconography throughout the app

### Development and Build Tools
- **Vite**: Fast build tool and development server with React plugin
- **esbuild**: Fast bundler for production server builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **TypeScript**: Type checking and compilation across frontend and backend

### Third-party Integrations
- **Unsplash**: Image CDN for product images and placeholder content
- **Service Worker**: Offline caching and PWA functionality
- **React Query**: Server state management with automatic caching and background updates