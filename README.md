# Ezesol Shutterstock Search (Ready for Vercel)

**What this is:** a minimal Next.js app (search UI) that queries Shutterstock's `GET /v2/images/search` via a secure server-side API route. It is designed to be deployed on Vercel and behave like the adobestocksify-style tool.

**Important (do this on Vercel):**
1. Create a Vercel project and import this repository (upload the zip contents to a GitHub repo or drag & drop to Vercel).
2. In **Project Settings → Environment Variables**, add a variable:
   - `SHUTTERSTOCK_TOKEN` = (paste the token you generated in Shutterstock API Explorer)
   Make sure it is added for the appropriate environment (Production/Preview/Development).
3. Deploy. After deployment, open `/` and use the search box.

**Local testing (optional, requires Node.js):**
- Create a `.env.local` file with:
```
SHUTTERSTOCK_TOKEN=your_token_here
```
- Then run:
```
npm install
npm run dev
```
Open http://localhost:3000

**Security note:** Do NOT commit your token publicly. Use environment variables in Vercel instead.

