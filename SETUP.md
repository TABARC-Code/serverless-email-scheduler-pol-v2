
# Setup Guide

This guide assumes minimal patience and moderate caffeine.

1 Install Node

node -v

If not installed, download from nodejs.org

2 Install Wrangler

npm install -g wrangler

wrangler --version

3 Login

wrangler login

4 Create KV

wrangler kv namespace create SCHEDULES

Copy the ID.

5 Edit config

Open:

my-cron-worker/wrangler.toml

Replace:

id = "YOUR_KV_NAMESPACE_ID"

6 Set secrets

wrangler secret put AUTH_TOKEN
wrangler secret put EMAIL_API_BASE

7 Deploy

cd my-cron-worker
wrangler deploy

Done.
