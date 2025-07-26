# Project Manager Web App

## Overview

This is a full-stack project management application built with modern web technologies. The application provides comprehensive project and task management capabilities with a focus on productivity, visual appeal, and user experience. It features a glassmorphism design aesthetic with both light and dark themes, though it defaults to dark mode for better focus during work sessions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a full-stack architecture with clear separation between client and server components:

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui styling system
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for robust form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **API Style**: RESTful API with JSON responses

### Build System
- **Development**: Vite for fast development server and hot module replacement
- **Bundling**: Vite for frontend, esbuild for backend bundling
- **Development Tools**: tsx for TypeScript execution in development

## Key Components

### Database Schema
The application uses a well-structured PostgreSQL schema with the following main entities:
- **Users**: Basic user information with authentication credentials
- **Projects**: Core project entities with title, description, category, priority, status, dates, and attachments
- **Tasks**: Subtasks belonging to projects with priority levels and due dates
- **Categories**: User-defined project categories with color coding
- **Focus Sessions**: Pomodoro timer sessions for productivity tracking

### Authentication & Authorization
Currently implements a simplified single-user system with a default user ("default-user"). The architecture is prepared for multi-user authentication but uses a simplified approach for the current implementation.

### UI/UX Features
- **Glassmorphism Design**: Modern glass-effect styling with backdrop blur
- **Dark/Light Themes**: Theme switching with localStorage persistence
- **Responsive Design**: Mobile-first approach with collapsible sidebar
- **Visual Indicators**: Priority-based color coding, overdue task highlighting, progress tracking
- **Interactive Elements**: Charts for analytics, progress bars, focus mode timer

### Core Functionality
- **Project Management**: CRUD operations for projects with categories, priorities, and due dates
- **Task Management**: Nested tasks under projects with completion tracking
- **Focus Mode**: Pomodoro timer functionality for productivity enhancement
- **Analytics**: Project and task statistics with visual charts
- **File Attachments**: Support for multiple file types (configured in schema)

## Data Flow

### Client-Server Communication
1. **API Requests**: Frontend uses TanStack Query for server state management
2. **Data Validation**: Zod schemas shared between client and server for consistent validation
3. **Error Handling**: Centralized error handling with toast notifications
4. **Real-time Updates**: Query invalidation for immediate UI updates after mutations

### State Management
- Server state managed by TanStack Query with automatic caching and synchronization
- Local UI state managed by React hooks
- Theme state persisted in localStorage with context provider
- Form state handled by React Hook Form with validation

## External Dependencies

### Core Dependencies
- **Database**: Neon Database (serverless PostgreSQL) via `@neondatabase/serverless`
- **ORM**: Drizzle ORM for type-safe database operations
- **UI Library**: Radix UI components for accessible, unstyled primitives
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Charts**: Chart.js for analytics visualization
- **Date Handling**: date-fns for date manipulation and formatting

### Development Dependencies
- **Build Tools**: Vite, esbuild for fast builds and development
- **TypeScript**: Full-stack type safety
- **Validation**: Zod for runtime type validation
- **Form Handling**: React Hook Form with Hookform resolvers

## Deployment Strategy

### Development
- **Local Development**: Uses tsx for TypeScript execution and Vite dev server
- **Hot Reload**: Vite provides instant feedback during development
- **Database**: Connects to Neon Database via DATABASE_URL environment variable

### Production Build
- **Frontend**: Vite builds static assets to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Static Serving**: Express serves built frontend assets in production
- **Environment**: Uses NODE_ENV to switch between development and production modes

### Database Management
- **Migrations**: Drizzle Kit handles database schema migrations
- **Schema**: Centralized schema definition in `shared/schema.ts`
- **Environment**: Requires DATABASE_URL environment variable for database connection

The application is designed to be easily deployable to platforms that support Node.js applications with PostgreSQL databases, such as Vercel, Railway, or similar platforms.