# Streaming Capstone Chat

A responsive product-discovery chat that streams AI responses as they are generated. The assistant asks focused questions, carries context across turns, and suggests a next step when it has enough information.

## Features

- Token-by-token responses using the AI SDK and Google Gemini.
- Thinking indicator, stop-generation control, and multi-turn chat.
- Auto-scroll while you are at the bottom, with a “Jump to latest” button if you scroll up.
- Responsive layout for desktop and mobile.
- Server-side model configuration and API key handling.

## Requirements

- Node.js 20.9 or later
- npm
- A Google Gemini API key

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root if you do not already have one. Add your key and, optionally, a model override:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   # Optional; defaults to gemini-3.5-flash-lite
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```

   Keep the key private. Do not commit `.env.local` or expose the key with a `NEXT_PUBLIC_` prefix.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run typecheck` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

## Deploy to Vercel

1. Import the GitHub repository into Vercel as a Next.js project.
2. In the Vercel project settings, add `GEMINI_API_KEY` as an environment variable for the environments you plan to use. Add `GEMINI_MODEL` only if you want to override the default model.
3. Deploy the project and test the deployed chat.

Environment variables in `.env.local` are not automatically uploaded to Vercel. Add them through Vercel's project settings, and never put secret values in the repository.

## Project structure

```text
app/
  api/chat/route.ts   Streaming chat API route
  page.tsx            Chat interface
  globals.css         Responsive chat styles
lib/
  ai/chat-config.ts   Gemini model and system prompt
```
