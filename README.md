# histoiresdaux-next

Next.js site (blog) powered by Contentful.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS) or [Bun](https://bun.sh/)

## Setup

1. Clone the repo and install dependencies:

   ```bash
   bun install
   ```

2. **Environment:** copy `.env.local.sample` to `.env.local` and set the values.

   - **Required (Contentful):** `VITE_CONTENTFUL_SPACE_ID`, `VITE_CONTENTFUL_ACCESS_TOKEN`
   - **Optional:** `VITE_CONTENTFUL_PREVIEW_ACCESS_TOKEN`, `NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID` (contact form), `NEXT_PUBLIC_UMAMI_WEBSITE_ID` (analytics)

   You can use a [Doppler](https://www.doppler.com/) account to manage secrets if you prefer.

## Run

- **Development:** `bun run dev` — dev server at http://localhost:3000
- **Production:** `bun run build` then `bun run start`
- **Lint:** `bun run lint`

## API keys

- [Contentful](https://www.contentful.com/developers/docs/) — Space ID and access token
- [Formspree](https://formspree.io/) — contact form ID (optional)
