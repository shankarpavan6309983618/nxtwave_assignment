# SwiftSell Setup Instructions (Chatbot) — NxtWave Webinar Qualifier

1. Create a new bot in SwiftSell and name it "NxtWave Webinar Qualifier Bot".
2. Add steps in this order:
   - Welcome message (text): "Hi! 👋 I'm the NxtWave Webinar assistant. Can I know your name?"
   - Input: name
   - Input: phone (validate phone)
   - Input: email (validate email)
   - Choice: role -> Student / Working Professional / Not interested / Maybe later
   - Choice: background -> Tech / Non-Tech
   - Choice: careerPath -> Full Stack / Data Science / AI-ML / Cybersecurity
   - Choice: readyToStart -> Yes / No

3. Conditional messaging (set up triggers/conditions using SwiftSell's "Conditions/Rules" feature):
   - If role == "Student" AND background == "Tech" -> show: "Great! You’re eligible for our Full Stack Fast-Track."
   - If role == "Working Professional" AND background == "Non-Tech" -> show: "Awesome! Many professionals like you have transitioned successfully."
   - If role == "Not interested" -> show: "No problem — thanks for your time. Have a great day!" and end the conversation.
   - If role == "Maybe later" -> show: "Sure — I'll close this session. Feel free to come back anytime." and end the conversation.

4. Qualification & Webhook (send email on qualify):
   - Define what you consider a "qualified" lead. Example criteria (can be customized):
     * role in [Student, Working Professional] AND readyToStart == "Yes"
   - On qualification, add an HTTP/webhook action pointing to your inbound email automation or intermediate receiver.
   - Webhook payload (JSON) to send (example):
```json
{
  "name": "Rohit Reddy",
  "email": "rohit@example.com",
  "phone": "9876543210",
  "status": "Hot Lead",
  "careerPath": "Data Science",
  "source": "Webinar Bot"
}
```

5. Email notification flow (if you prefer SwiftSell to send email):
   - Configure an outgoing email action with the above JSON fields formatted in the email body.
   - Or send the JSON to a webhook that forwards it to your email (e.g., a small server or Make scenario).

6. Bot Preview & Recording:
   - Use SwiftSell's preview feature to test every path. Record the screen (e.g., Loom) while you test to produce the required submission video.

7. Notes:
   - Keep the webhook URL ready; if you use Make you can paste the Make-generated webhook URL here.
   - Make sure to test "Not interested" and "Maybe later" to ensure the bot exits politely.