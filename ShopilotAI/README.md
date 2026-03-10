## Shopilot AI

Shopilot AI is an AI‑powered smart shopping and e‑commerce assistant built with Next.js, Genkit, Firebase, and Tailwind CSS. It helps users discover products, optimize carts, generate listings, and fine‑tune pricing from a single interface.

### Features

- **Conversational Product Discovery** – describe what you want and get relevant product suggestions.
- **Smart Cart Optimizer** – AI suggestions for better bundles, swaps, and savings.
- **Auto‑Generated Listings** – generate product titles, descriptions, and highlights.
- **Smart Pricing Assistant** – get competitive pricing suggestions.
- **Shopilot AI Chatbot** – general AI assistant with context about your products/customers.

### Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **UI**: React 18, Tailwind CSS, shadcn/ui, Lucide Icons
- **AI**: Genkit, Google AI
- **Backend / Data**: Firebase (configured via environment variables)

### Getting Started (Local)

1. **Install dependencies**

```bash
npm install
# or
pnpm install
```

2. **Configure environment**

- Create a `.env.local` file in the project root.
- Add the required keys (see `.env.example` if present, or your own Firebase/Genkit config).

3. **Run the dev server**

```bash
npm run dev
```

Then open the URL shown in the terminal (by default `http://localhost:9002`).

### Production Build

```bash
npm run build
npm start
```


