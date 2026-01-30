# Neon Factory

A retro-futuristic game asset editor for creating 3D vector graphics and sound effects with a distinctive neon aesthetic.

## Features

- **Vector Graphics Editor**: WebGL-powered 3D line drawing with real-time rendering
- **Noble Gas Color Palette**: Inspired by neon gas colors (Helium, Neon, Argon, Krypton, Xenon, Radon)
- **Rainbow Neon Colors**: Full spectrum of vibrant neon colors for creative freedom
- **Orbital Camera Controls**: Intuitive right-click rotation and mouse wheel zoom
- **AI Assistant**: Integrated chat interface for LLM-powered creative guidance
- **Sound Effect Editor**: (Coming soon)

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **Redux Toolkit** - State management
- **Tailwind CSS** - Utility-first styling with custom neon color palette
- **Vitest** - Unit testing framework
- **Axios** - HTTP client for LLM API integration

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing

```bash
npm test          # Run tests in watch mode
npm run test:ui   # Run tests with UI
npm run test:coverage  # Run tests with coverage report
```

### Build

```bash
npm run build
npm start
```

## Project Structure

```
neon-factory/
├── app/                  # Next.js app directory
│   ├── editor/          # Vector editor page
│   ├── sound/           # Sound editor page
│   ├── about/           # About page
│   └── layout.tsx       # Root layout
├── components/          # React components
│   ├── ColorPalette.tsx
│   ├── VectorCanvas.tsx
│   ├── ChatInterface.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── __tests__/       # Component tests
├── store/               # Redux store
│   └── slices/          # Redux slices
├── lib/                 # Utility libraries
│   └── llm.ts          # LLM API client
├── types/              # TypeScript type definitions
└── tailwind.config.ts  # Tailwind configuration
```

## Controls

### Vector Editor

- **Left Click**: Place points to draw lines
- **Right Click + Drag**: Rotate camera
- **Mouse Wheel**: Zoom in/out
- **Middle Click + Drag**: Pan camera
- **Enter/Escape**: Finish current line

## LLM Integration

The chat interface supports multiple LLM providers:

- OpenAI (GPT models)
- Anthropic (Claude models)
- Custom API endpoints

Configure your API key and model in the application settings (coming soon).

## Color Palette

### Noble Gases
- Helium: `#FFF4E6`
- Neon: `#FF073A`
- Argon: `#00FFFF`
- Krypton: `#39FF14`
- Xenon: `#9D00FF`
- Radon: `#FF00FF`

### Neon Rainbow
Red, Orange, Yellow, Green, Cyan, Blue, Purple, Pink, Magenta

## License

See LICENSE file for details.
