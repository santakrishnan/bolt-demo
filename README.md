# Bolt Design Demo

A modern demonstration application showcasing the Bolt Design System components built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Features

- 🎨 **4 Design Themes** - Default, Modern, Professional, and Minimal
- 🌓 **Dark Mode Support** - All themes work seamlessly in light and dark modes
- 🎯 **Live Theme Switching** - See color and typography changes in real-time
- 📦 **Published Package** - Uses `@santakrishnan/bolt-design` v1.0.3
- ⚡ **Modern Stack** - Next.js 16 App Router, React 19, TypeScript strict mode

## Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Visit http://localhost:3000

## What's Inside

This demo uses the published Bolt Design packages:

- `@santakrishnan/bolt-design@1.0.3` - Component library with root exports
- `@santakrishnan/bolt-design-tokens@1.1.0` - Design tokens and themes

## Demo Pages

- `/` - Home page with feature overview
- `/login` - Login form with theme switcher
- `/dashboard` - Dashboard layout with stats and data
- `/themes` - Component showcase with theme switcher

## Usage

Import components directly from the package:

```tsx
import { Button, Card, LoginForm } from "@santakrishnan/bolt-design";

export default function MyPage() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  );
}
```

## Theme Switching

Themes are applied via CSS classes on the HTML element:

- `theme-default` - Standard neutral theme
- `theme-modern` - Purple/blue modern theme
- `theme-professional` - Deep blue professional theme
- `theme-minimal` - Clean minimal theme

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui + Radix UI
- **Fonts**: Geist Sans & Geist Mono
- **Package Manager**: pnpm

## Links

- [Design System Repo](https://github.com/santakrishnan/bolt-design-system)
- [Design Tokens Repo](https://github.com/santakrishnan/bolt-design-token)
- [Demo Repo](https://github.com/santakrishnan/bolt-demo)
- [npm Package](https://www.npmjs.com/package/@santakrishnan/bolt-design)

## License

MIT
