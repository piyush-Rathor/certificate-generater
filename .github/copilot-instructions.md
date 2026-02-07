# Copilot Instructions for Certificate Generator

## Project Overview
Professional Next.js project setup with TypeScript, Redux Toolkit, React Hook Form, shadcn/ui, and Tailwind CSS.

## Tech Stack
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript (strict mode)
- **State Management**: Redux Toolkit + React-Redux
- **UI Components**: shadcn/ui + Tailwind CSS v4
- **Forms**: React Hook Form + Zod validation
- **Code Quality**: ESLint + Prettier
- **Styling**: Tailwind CSS with utility-first approach

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── forms/             # Form components
│   ├── common/            # Reusable components
│   └── providers/         # Context/Redux providers
├── store/                 # Redux store
│   ├── index.ts          # Store configuration
│   └── slices/           # Redux slices
├── hooks/                # Custom React hooks
├── types/                # TypeScript types
├── utils/                # Utility functions
└── constants/            # App constants
```

## Before Starting Work

### Essential Commands
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run format           # Format code with Prettier
npm run type-check       # TypeScript type checking
```

### Important Rules
1. **Always use path aliases**: `@/` instead of relative imports
2. **Component files**: Use `.tsx` for components with JSX, `.ts` for logic-only
3. **File naming**: Use kebab-case for file names (e.g., `user-profile.tsx`)
4. **Component structure**: One component per file
5. **TypeScript**: Always type function parameters and returns
6. **Server/Client components**: Mark client components with `'use client'`

## Common Development Tasks

### Adding a New Redux Slice
1. Create file in `src/store/slices/featureName.ts`
2. Define initial state and reducers
3. Add reducer to store in `src/store/index.ts`

### Creating a Form Component
1. Use React Hook Form + Zod for validation
2. Place in `src/components/forms/`
3. Use `'use client'` directive
4. Dispatch notifications on success/error using Redux

### Adding UI Components
```bash
npx shadcn@latest add button card input select
```

### Creating a New Page
1. Add folder in `src/app/page-name/`
2. Create `page.tsx` in that folder
3. Use App Router conventions
4. Consider layout files for shared structure

## Code Style Guidelines

### TypeScript Best Practices
- Use explicit types for all function parameters
- Use `type` for type aliases, `interface` for extending
- Avoid `any` type - use `unknown` if needed and narrow down
- Use discriminated unions for complex state

### React Best Practices
- Keep components small and focused
- Use hooks appropriately (custom hooks in `src/hooks/`)
- Memoize expensive computations
- Use `'use client'` only when necessary
- Prefer composition over inheritance

### Redux Best Practices
- Keep reducers pure
- Use selectors for state access
- Keep action payloads simple
- Use thunks for async operations (future)

### Styling Guidelines
- Use Tailwind CSS utilities
- Use `cn()` utility for merging class names
- Define component variants with `shadcn/ui`
- Avoid inline styles
- Mobile-first responsive design

## Git Workflow
1. Create feature branch from `main`
2. Make focused commits
3. Run linting and type-check before committing
4. Keep commits atomic and meaningful
5. Push and create pull request

## Performance Considerations
- Use Next.js Image component for images
- Implement lazy loading for heavy components
- Optimize bundle size with dynamic imports
- Use React memo for expensive components
- Monitor Core Web Vitals

## Environment Variables
- Public variables: Prefix with `NEXT_PUBLIC_`
- Private variables: No prefix
- Use `.env.example` as template
- Never commit `.env.local`

## Testing (Ready to Implement)
- Jest configured in `package.json`
- Ready for React Testing Library
- Tests should follow naming: `ComponentName.test.tsx`

## Common Patterns

### Using Redux State
```typescript
const dispatch = useAppDispatch();
const state = useAppSelector((state) => state.app.theme);
dispatch(setTheme('dark'));
```

### Form Submission
```typescript
const form = useForm({
  resolver: zodResolver(schema),
  defaultValues: {},
});

async function onSubmit(values: FormValues) {
  // Handle submission
  dispatch(setNotification({ message: '...', type: 'success' }));
}
```

### Conditional Styling
```typescript
import { cn } from '@/utils/cn';

<div className={cn('base-class', isActive && 'active-class')} />
```

## Troubleshooting

### Build Issues
- Run `npm install` to ensure dependencies
- Clear `.next` folder and rebuild
- Check TypeScript errors: `npm run type-check`

### Type Errors
- Check import paths are correct
- Verify generic types are properly defined
- Look for circular dependencies

### Performance Issues
- Use React DevTools Profiler
- Check Redux DevTools for unnecessary re-renders
- Implement code splitting where appropriate

## Resources
- [Next.js Docs](https://nextjs.org/docs)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [React Hook Form](https://react-hook-form.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Zod](https://zod.dev)

## Project Status
✅ Setup complete and tested
✅ All dependencies installed
✅ TypeScript compilation working
✅ ESLint and Prettier configured
✅ Build process verified

Ready for feature development!
