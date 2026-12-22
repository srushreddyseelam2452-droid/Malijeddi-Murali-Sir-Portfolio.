# Dr. Malijeddi Murali: Portfolio Website

A personal portfolio website with a built-in admin panel and contact form. It runs on a single Node.js server with **zero dependencies** (only Node built-ins), so there is nothing to install.

## Features

- Responsive single-page portfolio (`index.html`)
- Contact form that stores messages and can forward them to Slack, Discord, Make or Zapier
- Admin panel to edit site content, read and delete messages, export a backup, and change the password
- Secure login: scrypt password hashing, signed HttpOnly session cookies, and rate limiting
- Security headers, gzip compression, and auto-generated `robots.txt` and `sitemap.xml`
- Health check endpoint at `/healthz`

## Project structure

```
index.html      The website
server.js       Backend server (API, admin, static serving)
portrait.jpg    Profile photo
package.json    Project metadata (no dependencies)
render.yaml     Render deployment blueprint
```

`data.json` is created automatically on first run to store messages and edited content. It is git-ignored and must never be committed.

## Run locally

Requires Node.js 18 or later.

```bash
ADMIN_PASSWORD="choose-a-strong-password" node server.js
```

On Windows PowerShell:

```powershell
$env:ADMIN_PASSWORD="choose-a-strong-password"; node server.js
```

Then open http://localhost:3000. Sign in to the admin panel with username `admin` and the password you set.

## Environment variables

| Variable | Purpose |
|---|---|
| `ADMIN_PASSWORD` | Admin password used on first run (10+ characters recommended) |
| `SITE_URL` | Public site URL with no trailing slash, used for the sitemap and meta tags |
| `PORT` | Server port (default `3000`) |
| `TRUST_PROXY` | Set to `1` when behind Render or Cloudflare so rate limiting sees real client IPs |
| `NOTIFY_WEBHOOK_URL` | Forwards each contact message to a webhook so none are lost on free hosting |
| `DATA_DIR` | Folder for `data.json`; point it at a persistent disk in production |

## Deploy on Render

1. Push this repo to GitHub.
2. On [render.com](https://render.com), choose **New, then Blueprint**, and select this repo.
3. Set `ADMIN_PASSWORD` when prompted.
4. After the first deploy, set `SITE_URL` to your Render URL and save.
5. Visit `/healthz` to confirm the service is running, then sign in and change the admin password.

**Note:** Render's free plan uses an ephemeral disk, so data resets on every restart or redeploy. Either set `NOTIFY_WEBHOOK_URL` to keep a copy of every message, or use a paid plan with a persistent disk and set `DATA_DIR` to its mount path.

## Security notes

- Never commit `data.json`, since it contains the session secret and password hash.
- Change the admin password after first login.
- Keep `ADMIN_PASSWORD` in environment variables, never in the code.

## License

All rights reserved. © Dr. Malijeddi Murali.
