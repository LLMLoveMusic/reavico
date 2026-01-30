# Reavico

**React Vite Controller for DAW**

An avant-garde web application offering a modern controller for Digital Audio Workstations (DAW) using the power of modern UI and UX to build the most enjoyable way of making music.

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **Vitest** - Unit and component testing
- **MSW (Mock Service Worker)** - API mocking
- **Playwright** - End-to-end testing

## Features

- 🎛️ **Mixer Controls** - Channel strips with volume, pan, mute, and solo controls
- ▶️ **Transport Controls** - Play, pause, stop, and tempo controls
- 🎨 **Modern UI** - Built with Shadcn UI components and Tailwind CSS
- 🧪 **Comprehensive Testing** - Unit tests with Vitest, e2e tests with Playwright
- 🔌 **API Mocking** - MSW for testing API interactions

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Testing
```bash
npm test            # Run unit tests in watch mode
npm run test:ui     # Run unit tests with UI
npm run test:run    # Run unit tests once
npm run test:e2e    # Run e2e tests with Playwright
npm run test:e2e:ui # Run e2e tests with Playwright UI
```

## Project Structure

```
reavico/
├── e2e/                    # Playwright e2e tests
├── src/
│   ├── components/
│   │   └── ui/            # Shadcn UI components
│   ├── features/          # Feature components
│   │   ├── ChannelStrip.tsx
│   │   └── TransportControls.tsx
│   ├── lib/               # Utilities
│   ├── tests/             # Test setup and mocks
│   │   ├── mocks/         # MSW handlers
│   │   └── setup.ts       # Test configuration
│   ├── App.tsx            # Main app component
│   └── main.tsx           # App entry point
├── playwright.config.ts   # Playwright configuration
├── vitest.config.ts       # Vitest configuration
├── tailwind.config.js     # Tailwind configuration
└── vite.config.ts         # Vite configuration
```

## Architecture

This is an **agentic driven development** project, meaning:
- Components are modular and composable
- Tests are comprehensive and automated
- Development workflow is streamlined with modern tooling
- Code quality is maintained through linting and type checking

## Contributing

This project follows modern React best practices:
- TypeScript for type safety
- Component-driven architecture
- Comprehensive test coverage
- Accessible UI components

## License

See LICENSE file for details.
