# Railway Deployment Guide

## Prerequisites

- Railway CLI installed: `npm install -g @railway/cli`
- Railway account and project created

## Deploy Steps

### 1. Login to Railway

```bash
railway login
```

### 2. Link Project

```bash
railway link
```

### 3. Deploy

```bash
railway up
```

## Environment Variables

Set these in Railway dashboard:

| Variable       | Description                     | Required |
| -------------- | ------------------------------- | -------- |
| `NODE_ENV`     | Set to `production`             | Yes      |
| `NITRO_PRESET` | Set to `node-server`            | Yes      |
| `PORT`         | Railway sets this automatically | Auto     |

## Build Configuration

The `railway.json` file configures:

- **Build**: Uses Nixpacks with `bun install && bun run build`
- **Start**: Runs `bun run start` (node .output/server/index.mjs)
- **Healthcheck**: Checks root path `/`

## Nitro Preset

The project uses `node-server` preset which outputs to `.output/server/index.mjs`.

To verify locally:

```bash
bun run build
bun run start
```

## Troubleshooting

1. **Build fails**: Check `railway logs`
2. **Port binding**: Ensure app binds to `process.env.PORT`
3. **Healthcheck fails**: Verify app responds on `/`
