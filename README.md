# My Deskfolio

An interactive, notebook-and-desk-themed personal portfolio — flip through a virtual notebook sitting on a desk, complete with a pull-cord light switch and scattered desk stickers.

## Concept

Instead of a traditional scrolling page, the portfolio presents an "About Me" and project showcase inside a book-style notebook component that opens and turns pages, styled to look like a physical desk scene (complete with ambient stickers: coffee cup, terminal, floppy disk, rocket, and a "SHIPPED" stamp).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — build tool and dev server
- **[deskfolio](https://www.npmjs.com/package/deskfolio)** — the notebook/page-flip component library powering the core interaction
- **[pullcord](https://www.npmjs.com/package/pullcord)** — the light-switch pull-cord toggle for light/dark ambiance
- **Motion (Framer Motion)** — animations
- Custom SVG stickers for desk decoration (`src/deskfolio/stickers.tsx`)

## Project Structure
## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

Build for production:

```bash
npm run build
```
