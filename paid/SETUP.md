# Open your paid site

Plans: **CA$30 a month** or **CA$300 a year**, with **7 days free**.

- **Google** signs people in.
- **Stripe** takes the payments.
- **Cloudflare** runs the site and opens the course only for subscribers.

Do steps 1 to 5 in test mode first. No real money moves until step 6.

Run every command in the project folder. If a command says your Node version is too old, run `nvm use` first.

## 1. Make three accounts

| Account | Where | What it is for |
|---|---|---|
| Cloudflare | https://dash.cloudflare.com/sign-up | Runs the site. The free plan is enough to start. |
| Google Cloud | https://console.cloud.google.com | The "Continue with Google" button |
| Stripe | https://dashboard.stripe.com/register | Cards, the trial, renewals. It keeps a fee from each payment. |

## 2. Put the site on Cloudflare

1. Sign in:
   ```
   npx wrangler login
   ```
2. Make the list of subscribers:
   ```
   npx wrangler d1 create french-for-pr
   ```
   It prints a `database_id`. Copy it into `wrangler.jsonc`, in place of the zeros. If it offers to edit the file for you, answer no.
3. Prepare that list:
   ```
   npx wrangler d1 execute french-for-pr --remote --file paid/schema.sql
   ```
4. Publish:
   ```
   npm run paid:deploy
   ```
   It prints your address, such as `https://french-for-pr.yourname.workers.dev`. Keep it for the next steps. The page says "not open yet". That is correct for now.

**Your own domain (optional):** in Cloudflare, open the Worker → Settings → Domains & Routes → Add. Do this before steps 3 and 4, and use that address there.

## 3. The Google button

1. In Google Cloud Console, make a project. Open **Google Auth Platform** and fill in the app name and your email. Choose **External**.
2. Open **Clients → Create client → Web application**.
3. Under **Authorized JavaScript origins**, add your address from step 2, without a `/` at the end.
4. Copy the **Client ID** (it ends with `.apps.googleusercontent.com`) into `wrangler.jsonc`, between the quotes after `"GOOGLE_CLIENT_ID"`.
5. Under **Audience**, press **Publish app**, so that everyone can sign in.
6. Publish again: `npm run paid:deploy`

## 4. Stripe, in test mode

1. In Stripe, turn on test mode (or open a sandbox). Copy the **Secret key** that starts with `sk_test_`. You find it under Developers → API keys.
2. Run this with your own address:
   ```
   npm run paid:setup -- https://french-for-pr.yourname.workers.dev
   ```
   Paste the key when it asks. You will not see it on the screen. Then give your own Google email, so that the course is always free for you.

This makes the two prices, the cancel page and the connection to your site. You can run it again safely.

**Never put a secret key in a file, a chat or GitHub.**

## 5. Try it like a customer

Use a **second** Google account, because yours is always free.

- [ ] Open `/welcome`, choose Monthly, and sign in.
- [ ] Pay with the test card `4242 4242 4242 4242`, any future date, any CVC.
- [ ] The course opens, and `/welcome` shows the day the trial ends.
- [ ] Press **Manage or cancel** and cancel. The page says until when you can still use the course.
- [ ] Open the site in a private window. You see only the welcome page.

## 6. Go live

1. In Stripe, finish **Activate payments** (your identity and bank account).
2. In Stripe → Settings → Billing → **Subscriptions and emails**, turn on the email for **trials that are about to end**, and the emails for failed payments. Card companies expect the trial reminder.
3. Read `paid/public/terms.html`. It is a draft, so change what does not fit you, especially the refund rule.
4. Run step 4 again with the **live** key (`sk_live_…`).
5. Publish: `npm run paid:deploy`
6. Do one real payment with your own card on the second Google account, then refund it in Stripe.

People who signed up with a test card lose access when you go live. That is on purpose.

## Before you take money

- **Close the free copy.** While the GitHub Pages site and the public GitHub project exist, anyone can use the course without paying. GitHub Pages also does not allow running an online business. In GitHub: Settings → Pages → Unpublish site, then Settings → General → Change visibility → Private.
- **Save your own progress first.** It stays in the browser for the old address. In ⚙ Settings, save a backup on the old site and load it on the new one.
- **Videos** open on YouTube in the paid site, because YouTube does not allow charging for its player. If the course follows another teacher's videos or order, ask that teacher for permission.
- **The PDF book** is not part of the paid site. It belongs to its author.
- **Tax.** In Canada you usually must register for GST/HST after more than $30,000 of taxable sales in four quarters in a row. Ask an accountant about your case.

## Later

| You want to | Do this |
|---|---|
| Publish new lessons | `npm run paid:deploy` |
| Change a price | Change `paid/plans.js`, and the same numbers in `paid/public/` (`welcome.html`, `welcome.js`, `terms.html`). Run step 4 again, then `npm run paid:deploy`. People who already pay keep their old price. |
| Refund someone, or see who pays | Stripe Dashboard |
| Give someone free access | `npx wrangler secret put OWNER_EMAILS`, then type all the emails with a comma between them, yours too |
| Check the system on your computer | `npm run paid:build`, then `npm run paid:test` |
| See errors | `npx wrangler tail` |
