This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel from GitHub

This repository is ready for Vercel's GitHub import flow.

1. Push the latest `main` branch to GitHub.
2. In Vercel, choose **Add New... > Project**.
3. Import `Appstify-Solution/apstifi-web` from GitHub.
4. Use these settings:
   - Framework Preset: `Next.js`
   - Root Directory: `.`
   - Install Command: `npm ci`
   - Build Command: `npm run build`
   - Output Directory: leave empty / framework default
   - Node.js Version: `20.x`
5. Add any required environment variables in Vercel before deploying.
6. Click **Deploy**.

After import, every push to `main` creates a production deployment. Pull requests and other branches create preview deployments.
