# NxtWave Assignment Deliverables (Local Package)

This package contains templates, diagrams, scripts and step-by-step guides for completing the three tasks described in your assignment:
- Task 1: Omnichannel Lead Nurturing Workflow (flowchart + export)
- Task 2: Chatbot Setup with SwiftSell (bot flow JSON + instructions)
- Task 3: Make (Integromat) Automation with Webform -> Google Sheets -> Email (form, webhook server, instructions)

**What is included**
- `flowchart.png` — Flowchart image for Task 1.
- `chatbot.json` — Chatbot flow and mapping for Task 2 (use in SwiftSell or as a blueprint).
- `swiftSell_instructions.md` — Step-by-step setup instructions for SwiftSell, conditional messages, and webhook payloads.
- `webflow_form.html` — Simple HTML form you can import into Webflow or host anywhere for Task 3.
- `make_instructions.md` — Step-by-step Make scenario blueprint (webhook, Google Sheets, Gmail modules).
- `webhook_server.js` — A local Node.js Express webhook receiver that saves form submissions to `responses.csv` and can send a confirmation email via nodemailer (for local testing).
- `responses_sample.csv` — Example Google Sheets CSV export with headers and sample row.
- `README.md` — this file with run and Git publish instructions.
- `publish_to_git.md` — Exact commands and steps to publish the project to GitHub (one-time steps included).
- `license.txt` — MIT license for the sample code.
- `export_package.zip` — This entire folder zipped (same content).

**Notes & Limitations**
- I cannot create remote accounts, upload to Google Drive, or publish Make scenarios on your behalf. Instead this package contains fully-detailed, ready-to-follow templates and runnable local server code so you can test flows locally before uploading/implementing in SwiftSell, Make, Webflow, and Google Drive.
- For Task 2 & Task 3 you will need actual SwiftSell / Make / Webflow accounts to implement the flows and to record the videos. I include exact copy-paste payloads, webhook JSON and instructions to make that process quick.

---

## Quick local tests (what you can do right now)

1. View the flowchart:
   - Open `flowchart.png` in any image viewer.

2. Inspect chatbot flow:
   - Open `chatbot.json` and `swiftSell_instructions.md` for the full bot script and webhook JSON.

3. Test the webhook server locally (simulate form -> webhook -> sheet & email):
   - Requires Node.js (v16+) and npm installed locally.
   - Install dependencies and run the server (commands below).
   - Use the provided `webflow_form.html` to POST to the webhook URL (or open it and change form action to your forwarded ngrok URL).
   - The server writes into `responses.csv` (same folder) and logs sending a confirmation email (configurable).

### Run locally (Node.js webhook server)
```bash
# from inside nxtwave_assignment folder
cd /path/to/nxtwave_assignment

# 1) Install deps (Node.js required)
npm init -y
npm install express body-parser nodemailer cors

# 2) Run server
node webhook_server.js

# 3) Use the web form (open webflow_form.html in browser) and set its action attribute to:
#    http://localhost:3000/webhook
# 4) Submit the form — server will append to responses.csv and attempt to send an email (configure credentials in the file).
```

### Publish to GitHub (commands in `publish_to_git.md`)
Follow the step-by-step there to push this folder to a GitHub repo. It includes creating a new repo, git init, commit, and push steps.

---
If you'd like, I can now:
- Create a short script that uses ngrok to expose the webhook and auto-update the HTML form action (I can provide steps and code — you must run locally).
- Generate a simple demo video script you can record showing the flows end-to-end.