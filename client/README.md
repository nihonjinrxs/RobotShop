# RobotShop — Client

React + TypeScript frontend for the RobotShop inventory management system.

## Tech stack

- **React** with **TypeScript** — UI components
- **Vite** — dev server and bundler
- **MUI (Material-UI)** — component library
- **Zustand** — lightweight state management
- **React Router** — client-side routing

## Architecture

```
src/
├── components/   # Reusable UI components (Layout, dialogs, etc.)
├── pages/        # Route-level page components
├── store/        # Zustand state stores
├── theme.ts      # MUI theme configuration
├── App.tsx       # Router definition
└── main.tsx      # Entry point with ThemeProvider
```

### Routing

Defined in `App.tsx` using `createBrowserRouter`. Layout component provides AppBar + Drawer navigation via `<Outlet />`.

### State management

Zustand stores live in `src/store/`. Currently:
- `auth.ts` — authentication token and user info

### Styling

MUI's `ThemeProvider` wraps the app. Theme customizations go in `theme.ts`. Component-level styles use MUI's `sx` prop or `styled` API.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build locally |

## Development

```bash
# Start dev server (default: http://localhost:5173)
npm run dev
```

The app expects a backend API at `http://localhost:3001` (configurable via VITE_API_URL env var when the backend is set up).
