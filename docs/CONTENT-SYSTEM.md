# Content System for Marketing

Priority 3.

## Options
1. **Astro Content Collections** (recommended start)
   - Markdown/MDX in `src/content/`
   - Type-safe with Zod
   - Fast, no external dependency
   - Webhook rebuild on Git push or simple CI

2. **Ghost headless CMS**
   - Excellent editor experience
   - Use `@tryghost/content-api` or community loader
   - Webhook to trigger Cloudflare rebuild on publish
   - Good for non-technical content creators

3. Other (Sanity, etc.) if more structure needed later.

Start with content collections for blog/resources, migrate existing posts. Add Ghost if team prefers visual editor.
