# Certificate Generator - Professional Next.js Setup

A production-ready Next.js project with modern best practices, type safety, state management, and form validation.

## 🚀 Tech Stack

### Core Framework
- **Next.js 14+** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety and better DX

### State Management
- **Redux Toolkit** - Predictable state management with minimal boilerplate
- **React-Redux** - React bindings for Redux

### UI & Styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components built on Radix UI
- **Lucide React** - Beautiful icon library

### Forms & Validation
- **React Hook Form** - Performant form library with minimal re-renders
- **Zod** - TypeScript-first schema validation
- **@hookform/resolvers** - Integration between React Hook Form and Zod

### Development Tools
- **ESLint** - Code quality and styling
- **Prettier** - Code formatting
- **TypeScript Compiler** - Type checking

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/               
│   ├── ui/                  # shadcn/ui components
│   ├── forms/               # Form components (ExampleForm)
│   ├── common/              # Reusable components
│   └── providers/           # App providers (Redux, Notifications)
├── store/                    # Redux store configuration
│   ├── index.ts             # Store setup
│   └── slices/              # Redux slices (appSlice)
├── hooks/                    # Custom React hooks
│   ├── useAppDispatch.ts    # Typed dispatch hook
│   ├── useAppSelector.ts    # Typed selector hook
│   └── index.ts             # Hook exports
├── types/                    # TypeScript type definitions
│   └── index.ts             # API response types, etc.
├── utils/                    # Utility functions
│   ├── cn.ts                # Tailwind class merging
│   ├── api.ts               # API client functions
│   └── validation.ts        # Common validation schemas
├── constants/                # App constants
│   └── index.ts             # Routes, notification timeout, etc.
├── lib/                      # Library utilities (shadcn)
│   └── utils.ts
├── .env.local               # Local environment variables
├── .env.example             # Environment variables template
├── .prettierrc               # Prettier configuration
├── .eslintrc.json           # ESLint configuration
└── tsconfig.json            # TypeScript configuration
```

## 🎯 Key Features

### 1. **Type-Safe Redux Store**
- Strongly typed actions and selectors
- Middleware configuration for async operations
- Redux DevTools enabled in development
- Example app slice with theme and notification state

### 2. **Form Handling with Validation**
- React Hook Form for performance (minimal re-renders)
- Zod for schema validation with TypeScript support
- Example form component showing best practices
- Field-level error handling and messages

### 3. **Professional UI Components**
- Built-in shadcn/ui components (Button, Card, Form, Input, etc.)
- Responsive design with Tailwind CSS
- Dark mode support ready
- Lucide icons for rich iconography

### 4. **Performance Optimizations**
- Next.js App Router for server components
- Code splitting and lazy loading ready
- Image optimization with Next.js Image component
- CSS optimization with Tailwind CSS

### 5. **Best Practices**
- ESLint configuration for code quality
- Prettier for consistent code formatting
- TypeScript strict mode enabled
- Path aliases (@/*) for cleaner imports
- Environment variable management

### 6. **Notification System**
- Redux-based notification state
- Automatic notification dismissal
- Built-in providers for easy integration
- Toast-like notification UI

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (v20+ recommended)
- npm, yarn, pnpm, or bun

### Installation

1. **Project already created** ✓

2. **Dependencies already installed** ✓

3. **Environment Setup**:
```bash
# Environment file is ready at .env.local
# Customize as needed for your setup
```

### Development

**Start the development server:**
```bash
npm run dev
```

Visit http://localhost:3000 to see your application.

### Build & Production

**Build for production:**
```bash
npm run build
```

**Start production server:**
```bash
npm start
```

## 📝 Scripts

```bash
# Development
npm run dev                 # Start development server with hot reload

# Building
npm run build              # Build for production
npm start                  # Start production server

# Code Quality
npm run lint               # Run ESLint
npm run lint:fix          # Fix ESLint issues
npm run format            # Format code with Prettier
npm run format:check      # Check code formatting

# Testing
npm run type-check        # TypeScript type checking
npm test                  # Run tests (Jest setup ready)
npm run test:watch       # Run tests in watch mode
```

## 📄 License

MIT

**Happy coding! 🚀**
