# reachable

AI Studio applet built with [Next.js](https://nextjs.org) 15, React 19, TypeScript, and Tailwind CSS v4.

<img width="1919" height="894" alt="image" src="https://github.com/user-attachments/assets/a50635e9-aaf7-4347-ab82-1bb5e86c7f15" />

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19, Tailwind CSS v4, shadcn/ui primitives (`components.json`)
- **Animations:** Motion (Framer Motion)
- **Forms:** React Hook Form + `@hookform/resolvers`
- **Icons:** Lucide React
- **Language:** TypeScript
- **Package Manager:** npm

## Getting Started

### Prerequisites

- Node.js 18+ (recommended 20+)
- npm

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

Configure `.env.local` with your values:

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | API key for Gemini AI calls (injected by AI Studio at runtime) |
| `APP_URL` | Public URL of the hosted applet (injected by AI Studio at runtime) |

### Development

```bash
# Start the Next.js dev server (Turbopack)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Production

```bash
# Build for production (standalone output)
npm run build

# Start the production server
npm start
```

### Other Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run clean` | Clean Next.js cache |

## Project Structure

```
reachable/
├── app/               # Next.js App Router (pages, layout, globals)
├── components/        # React components
├── hooks/             # Custom React hooks
├── lib/               # Utility libraries
├── public/            # Static assets
├── .env.example       # Example environment variables
├── next.config.ts     # Next.js configuration
├── tailwind.config.*  # Tailwind CSS configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Dependencies and scripts
```

## Deployment

This app is configured with `output: 'standalone'` for efficient containerized deployment (e.g., Docker, Cloud Run). Environment variables `GEMINI_API_KEY` and `APP_URL` are injected automatically by AI Studio at runtime.

## Debugging

See `.vscode/launch.json` for VS Code launch configurations to debug the Next.js dev server.

## License

Private project.
