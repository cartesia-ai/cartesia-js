# Next.js Example

A simple Next.js app showcasing Cartesia in a browser.

## Setup

1. Create `examples/nextjs/.env.local` with your API key (the token route reads it on the server; it is never sent to the browser):

   ```bash
   CARTESIA_API_KEY=your-api-key
   ```

2. Install dependencies and start the dev server from `examples/nextjs`:

   ```bash
   # not pnpm!
   npm install
   npm run dev
   ```

   `npm run dev` builds the SDK from the repo root first, so the root dependencies must be installed too (`pnpm install` in the repo root).

3. Open http://localhost:3000.

The browser gets a short-lived access token from `app/api/token/route.ts`. That route has no authentication of its own; in a real app, put it behind your app's auth and rate limiting.

The Cartesia SDK works in browsers, including WebSockets. This example is the exception: it imports the SDK from your filesystem rather than installing it into `node_modules` like a normal package, so WebSockets won't work here. In your own project, install `@cartesia/cartesia-js` as a dependency and they will work as expected.
