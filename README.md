# VentureCheck

VentureCheck is a full-stack AI Startup Idea Validator MVP built with Next.js App Router, Tailwind CSS, MongoDB, Mongoose, OpenRouter, and shadcn-style UI components.

## Features

- Submit a startup idea with title and description
- Generate a structured AI validation report
- Persist reports in MongoDB
- Browse all saved ideas in a dashboard
- Open a detail page with formatted analysis sections
- Delete saved ideas
- Toast notifications, loading states, and skeleton screens

## Tech stack

- Next.js 14 App Router
- Tailwind CSS
- MongoDB with Mongoose
- OpenRouter via the OpenAI-compatible JavaScript SDK
- shadcn-style UI components

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` manually with either free mock mode or live OpenRouter mode.

   Free local mock mode:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/venturecheck
   MOCK_AI=true
   OPENROUTER_API_KEY=
   OPENROUTER_MODEL=openai/gpt-5.2
   OPENROUTER_SITE_URL=http://localhost:3000
   OPENROUTER_SITE_NAME=VentureCheck
   ```

   OpenRouter mode:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/venturecheck
   MOCK_AI=false
   OPENROUTER_API_KEY=your_openrouter_key_here
   OPENROUTER_MODEL=openai/gpt-5.2
   OPENROUTER_SITE_URL=http://localhost:3000
   OPENROUTER_SITE_NAME=VentureCheck
   ```

3. Start MongoDB locally or point `MONGODB_URI` at MongoDB Atlas.

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## API routes

- `POST /api/ideas`
- `GET /api/ideas`
- `GET /api/ideas/:id`
- `DELETE /api/ideas/:id`

## AI prompt used

```text
You are a senior startup analyst. Return ONLY valid JSON with:
problem, customer, market, competitor (3 items with name + differentiation),
tech_stack (array), risk_level, profitability_score (0-100), justification.
```

## Project structure

```text
app/
  api/ideas/
  dashboard/
  ideas/[id]/
components/
lib/
models/
types/
```

## Free local mode

When `MOCK_AI=true`:

- idea analysis is generated locally with deterministic mock output
- MongoDB is still used for persistence
- no OpenRouter API key is required
