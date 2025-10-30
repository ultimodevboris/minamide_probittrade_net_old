# minamide_probittrade_net_old

OLD [ probittrade.net ] for TRADING built with Next.js | DEPRECATED

> Pro Crypto TradingView Platform using Next.js - Optlynx

> minamide_probittrade

PROBITTRADE (port `3080`) | `probittrade`

## Prerequisites

```yaml
# ultimo vps is set for v16.17.0
node.js: 16.17.0
npm: 8.15.0

next: 13.5.7
react: 18.1.0
typescript: 4.8.4
```

## Getting Started

```bash
# `--legacy-peer-deps` is important for fixing version mismatching
$ npm install --legacy-peer-deps

# run dev server
$ npm run dev

$ npm run build
```

Open http://localhost:3080 with browser.

## How To Deploy

```bash
$ npm run build

# install (check) pm2
$ pm2 -v
$ npm install -g pm2

$ cd /PATH/TO/probittrade.net
$ npm run build

# start Next.js app with pm2
$ pm2 start npm --name "probittrade" -- start

# save pm2 process list
$ pm2 save
$ pm2 list
```

## Tips

- Start editing the page by modifying `pages/index.tsx`.

- **API routes** can be accessed on http://localhost:3080/api/hello.

  This **endpoint** can be edited in `pages/api/hello.ts`.

- The `pages/api` directory is mapped to `/api/*`.

  Files in this directory are treated as **API routes** instead of React pages.

- This project uses `next/font` to automatically optimize and load Inter, a custom Google Font.
