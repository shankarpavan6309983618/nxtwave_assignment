# Make (Integromat) Scenario Blueprint — Webform → Google Sheets → Email

1. Create a free Make account and a new Scenario.
2. Add the following modules in sequence:
   - Webhook (Custom webhook) [Trigger]
     * Create a new custom webhook; copy its URL.
   - Google Sheets (Create a row) [Action]
     * Connect your Google account and choose spreadsheet + worksheet.
     * Map form fields to columns (Name -> Column A, Email -> Column B).
   - Gmail (Send an email) [Action]
     * Connect Gmail and compose a confirmation email to the lead. Use mapped email address.
3. Configure the Webflow/web form to POST to the Make webhook URL (or use the provided `webflow_form.html` and change `action` to your Make webhook URL).
4. Test the scenario by submitting the form. Make will receive the webhook, insert a row in Google Sheets and send the email.
5. Important mapping tips:
   - Use `{{payload.name}}` and `{{payload.email}}` mapping fields in Make when mapping to Google Sheets or Gmail module.
   - Use error handlers/retry settings in Make (default free plan has limited operations) and set scenario to "On demand" or schedule as needed.
6. Example Webhook payload expected (form submission):
```json
{
  "name":"Shankar P K",
  "email":"shankar@example.com"
}
```