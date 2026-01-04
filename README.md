This is a [Next.js](https://nextjs.org/) project bootstrapped with [`c3`](https://developers.cloudflare.com/pages/get-started/c3).

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components.
- `public/`: Static assets (images, fonts).

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Deployment**: Cloudflare Pages

## Getting Started

1. **Install dependencies**:

   ```bash
   pnpm install
   ```

2. **Run development server**:

   ```bash
   pnpm dev
   ```

3. **Open**: [http://localhost:3000](http://localhost:3000)

## Cloudflare Integration

This project is configured for Cloudflare Pages.

- `pnpm pages:build`: Build for Pages.
- `pnpm preview`: Preview locally with Wrangler.
- `pnpm deploy`: Deploy to Cloudflare Pages.
