# EcomNext AI · WhatsApp bridge

Links a spare company WhatsApp number to EcomNext AI. Messages in each courier
group reach the agents; their replies are posted back in the group.

1. Name each group after its courier, e.g. **EcomNext × Xpressbees**, and add the company number to it.
2. Windows: double-click **`bridge/start.cmd`** and paste your EcomNext link and the bridge token when asked.
   Mac or Linux: run `bridge/start.sh`. Or by hand, with Node 20+:
   ```bash
   cd bridge && npm install
   ```
   ```bash
   ECOMNEXT_URL=https://your-app.onrender.com AGENT_INBOUND_TOKEN=same-as-the-server npm start
   ```
3. Scan the QR code with the company phone: WhatsApp → Linked devices → Link a device.

The Resolve Hub screen shows **Live WhatsApp** while the bridge is connected.
This links the way WhatsApp Web does, not through WhatsApp's official API, so use a spare number.
The login is saved in `bridge/auth/`; never commit it.
