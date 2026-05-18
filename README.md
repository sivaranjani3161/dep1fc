# FinestCoder Website

Next.js application with CI/CD deployment to a self-managed server using PM2.

## Local Development

Install dependencies and run the app:

```bash
npm ci
npm run dev
```

Production build/start commands:

```bash
npm run build
npm start
```

## Deployment Overview

This project deploys through GitHub Actions over SSH (no Docker in deploy pipeline):

- `Deploy` workflow (`.github/workflows/deploy.yml`)
  - Runs only on push to `release`.
  - SSH into server, checks out target commit, installs deps, builds app, reloads PM2.
- `Rollback` workflow (`.github/workflows/rollback.yml`)
  - Manual trigger only.
  - Rolls back to `rollback_ref` (if provided), otherwise to last successful deployed SHA.

PM2 app config is stored in `ecosystem.config.json`.

## Server Prerequisites

Ensure the deployment server has:

- Node.js 20+ and npm
- PM2 installed globally (`pm2` command available in PATH)
- Git
- A checked-out repository at the deploy path
- SSH access for the GitHub Actions deploy key user

Recommended PM2 setup once on server:

```bash
pm2 startup
pm2 save
```

## Required GitHub Secrets

Set these repository secrets:

- `DEPLOY_HOST`: server hostname or IP
- `DEPLOY_USER`: SSH user
- `DEPLOY_SSH_PORT`: SSH port (for example `22`)
- `DEPLOY_SSH_KEY`: private key used by GitHub Actions
- `DEPLOY_PATH`: absolute path to project on server

## Deploy Flow

1. Push to `release`.
2. Workflow connects to server and executes:
   - `git fetch --all --prune`
   - `git checkout release`
   - `git reset --hard <target_sha>`
   - `npm ci`
   - `npm run build`
   - `pm2 startOrReload ecosystem.config.json --update-env`
   - `pm2 save`
3. Successful deploy SHA is saved to `.pm2-last-successful-sha` on server.

## Rollback Flow

Run the `Rollback` workflow from GitHub Actions:

- With `rollback_ref`: rollback to specific commit/tag/branch.
- Without `rollback_ref`: rollback to SHA stored in `.pm2-last-successful-sha`.

Rollback runs the same build + PM2 reload sequence, then updates `.pm2-last-successful-sha` to the active commit.
