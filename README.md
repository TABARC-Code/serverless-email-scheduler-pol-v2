
# Serverless Email Scheduler - POL V2


### A lightweight serverless system for scheduling email notifications, webhooks, and proof‑of‑life alerts using Cloudflare Workers.

<p align="center">
  <img src=".branding/tabarc-icon.svg" width="180" alt="TABARC-Code Icon">
</p>

<p align="center">
  <img src=".branding/tabarc-icon.svg" width="180" alt="TABARC-Code Icon">
</p>

The idea is simple:

Run something **later**, without running your own server.

Works well for:

- reminder emails
- delayed webhooks
- Home Assistant automations
- Google Calendar reminders
- proof‑of‑life / dead‑man switch systems

Once deployed, the worker quietly runs tasks in the background.

---

# Quick Demo (5 lines)

Schedule something:

POST /send

{
  "id": "demo",
  "time": "2026-01-01T12:00:00Z",
  "emailData": {
    "subject": "Hello",
    "bodyMessage": "This ran later."
  }
}

The worker stores it and executes it when the time arrives.

That's basically the whole project.

---

# How It Works

Something schedules a task → the worker stores it → a cron job runs → the action happens.

Home Assistant / Script / API
        │
        ▼
Cloudflare Worker API
        │
        ▼
Cloudflare KV Storage
        │
        ▼
Cron Trigger (every minute)
        │
        ▼
Webhook / Email / Notification

The worker checks every minute to see if something needs to run.

---

# Home Assistant Examples

## Proof of Life Button

Press a button daily.

If you stop pressing it, an alert fires.

Example rest_command:

rest_command:
  proof_of_life_reset:
    url: "https://YOUR-WORKER.workers.dev/send"
    method: POST
    headers:
      Content-Type: application/json
      X-User-Id: home
      X-Auth-Token: YOUR_SECRET
    payload: >
      {
        "id": "proof_of_life_home",
        "time": "{{ (now() + timedelta(hours=24)).isoformat() }}",
        "url": "ignored",
        "emailData": {
          "subject": "Proof of life alert",
          "bodyMessage": "No activity detected."
        }
      }

Automation example:

alias: Proof Of Life Button
trigger:
  - platform: state
    entity_id: sensor.proof_of_life_button
action:
  - service: rest_command.proof_of_life_reset

---

# API

POST /send
Schedules a task.

{
  "id": "example_task",
  "time": "2026-03-21T10:00:00Z",
  "emailData": {
    "subject": "Example",
    "bodyMessage": "Hello from the scheduler"
  }
}

If the ID already exists it overwrites the previous schedule.

GET /status
Returns scheduled jobs.

POST /cancel
Cancels one job.

POST /reset
Deletes all jobs for the user.

---

# Setup

See SETUP.md for the idiot‑friendly guide.

---

# License

MIT
