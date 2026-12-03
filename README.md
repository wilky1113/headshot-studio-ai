# Headshot Studio AI — deployment candidate

This is a Node.js web application, not a standalone HTML file. Use an always-on Render web service and PostgreSQL database; the background worker needs a running process. Do not use static hosting or sleeping/free services for paid orders. No live credentials are included. API contracts, pricing, privacy obligations and end-to-end behavior must be verified before accepting real payments.

## 1. Create accounts
Create accounts at github.com, render.com, dashboard.stripe.com, platform.openai.com and resend.com. Enable API billing in OpenAI and confirm your image model supports multiple reference images. Verify a sending domain in Resend. Obtain a business/support email. Keep all secrets private.

## 2. Upload source
Extract the ZIP. In GitHub create a private repository. Upload the contents of the extracted folder (package.json must be at the repository root). Include hidden configuration files, but never upload a real .env file. You can also use GitHub Desktop to commit and push the folder.

## 3. Host
In Render create a PostgreSQL database and a paid, always-on Web Service connected to the repository. Choose Node, build command `npm install`, start command `npm start`. Choose the same region for the database and service. Copy the database internal connection URL. Set the environment variables listed in .env.example using the Render environment settings. Set BASE_URL to the HTTPS Render service URL, no trailing slash. Use a random admin password of at least 24 characters. Start with Stripe test keys. Initial deploy may fail until all variables are entered.

## 4. Stripe
In Stripe test mode create a webhook destination pointing to https://YOUR-SITE/webhook. Subscribe to checkout.session.completed, checkout.session.async_payment_succeeded and charge.refunded. Copy its signing secret to STRIPE_WEBHOOK_SECRET and redeploy. Price is fixed server-side at 999 CAD cents. No Stripe product setup is required. Refund failed orders manually in Stripe. Verify taxes and registration obligations before live mode; automatic tax is not configured.

## 5. Test
Visit the service URL. Upload 3–5 consenting adult reference photos. Select a background, outfit and appearance. Use Stripe test card 4242 4242 4242 4242, future expiry and any valid CVC. This uses real OpenAI API credits and may send real email even in Stripe test mode. Confirm payment, queue, generation, download and email. Visit /admin and sign in as admin using your configured password. Check refund handling, invalid uploads, abandoned checkout, webhook replay, failed generation, unauthorized access, deletion and mobile layout. Check logs without logging photos or secrets. Verify that the OpenAI model and Resend sender work. Test a service restart during processing. Do not go live until these checks pass.

## 6. Go live
Review and customize public/legal.html with a Canadian privacy/legal professional, including actual provider retention, privacy contact, business identity, consumer rights and applicable tax. Configure database backup retention and deletion practices; deletion from active storage does not remove backups immediately. Confirm provider data processing terms. Set a custom domain in Render if desired, update BASE_URL, configure Stripe live keys and a separate live webhook secret. Test a small real transaction and refund. Share the HTTPS URL. Never share the admin password or order access codes.

## Operations and limitations
The admin dashboard shows lifetime paid orders, refunds, completed/failed counts and estimated contribution based on ESTIMATED_COST_CENTS (default 145); it does not measure actual API invoices, taxes or fixed costs. Background swatches are illustrative. The app generates one image, not a guaranteed likeness. Orders use unguessable bearer links; customers should keep them private. Source photos are resized and metadata stripped; scheduled deletion runs while the service is online. Database backups and external provider retention are separate. Failed orders require manual support/refunds. The app has basic rate limits and password protection; obtain a security review, add monitoring, spending limits, abuse prevention, backup policy and load testing before public marketing. A worker interruption marks the order failed after 15 minutes rather than risking duplicate generation charges. Use one service instance initially. No automated tax, legal compliance certification, or live integration test is included.

## Local run (optional)
Install Node 22+ and PostgreSQL. Copy .env.example to .env and fill in real test credentials. Run npm install then npm start. Open http://localhost:3000. Stripe webhooks require a public HTTPS endpoint or Stripe CLI forwarding. Set BASE_URL accordingly.
