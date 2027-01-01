# Launch guide — lightoftheworldfoundation.world

Your site is a static site (`index.html`, `style.css`, `script.js`, images) hosted
**free on GitHub Pages** from the `main` branch of
`leonkambasha/light-of-the-world-foundation`, with your Name.com domain pointed at it.

## Already done for you (in this repo)

- [x] `CNAME` file containing `lightoftheworldfoundation.world`
      (this is what tells GitHub Pages your custom domain)
- [x] `.nojekyll` file (so GitHub serves all files exactly as-is)
- [x] GitHub Pages enabled: source = `main` branch, root `/`

## STEP 1 — Add these DNS records at Name.com (you do this)

GitHub's own order matters: the domain is registered in GitHub (via the `CNAME`
file above) *before* DNS is pointed at it, which protects the domain.

1. Go to [name.com](https://www.name.com) and log in.
2. Click **My Domains** (top right), then click **lightoftheworldfoundation.world**.
3. Click **Manage DNS Records**.
4. **Delete conflicting records first:**
   - Delete any existing **A** records with a **blank Host** (these currently point
     to Name.com parking IPs `52.52.192.191` / `13.52.188.95`).
   - Delete any existing **CNAME** record with Host `www`, if present.
   - If **URL Forwarding** is turned on for the domain, turn it **off** — forwarding
     conflicts with DNS records.
   - ⚠️ Do **NOT** delete MX or TXT records — those are for email and must stay.
5. **Add the 4 A records below** (one at a time — Type `A`, Host **leave blank**,
   TTL `300`):
   - Answer: `185.199.108.153`
   - Answer: `185.199.109.153`
   - Answer: `185.199.110.153`
   - Answer: `185.199.111.153`
6. **Add the www CNAME record** (Type `CNAME`, Host `www`, TTL `300`):
   - Answer: `leonkambasha.github.io`
     (note: *no* repository name after it — just `leonkambasha.github.io`)

Reference table:

| Type  | Host (Name.com) | Answer                 | TTL |
|-------|-----------------|------------------------|-----|
| A     | *(blank)*       | 185.199.108.153        | 300 |
| A     | *(blank)*       | 185.199.109.153        | 300 |
| A     | *(blank)*       | 185.199.110.153        | 300 |
| A     | *(blank)*       | 185.199.111.153        | 300 |
| CNAME | www             | leonkambasha.github.io | 300 |

## STEP 2 — Turn on HTTPS on GitHub (after DNS)

1. DNS changes usually take 15 minutes to a few hours (up to 24h worst case).
2. Open your repo → **Settings → Pages**.
3. Confirm **Custom domain** shows `lightoftheworldfoundation.world`.
   - If GitHub shows a DNS error, wait and click **Save** again — it checks
     automatically once the records above propagate.
4. When the **Enforce HTTPS** checkbox becomes available, tick it.
   GitHub issues a free Let's Encrypt certificate automatically; it can take
   up to an hour (occasionally up to 24h) before the checkbox unlocks.

## STEP 3 — Test

- `https://lightoftheworldfoundation.world`
- `https://www.lightoftheworldfoundation.world` (redirects to the version above)

Both should load your homepage with a padlock (HTTPS).

## Troubleshooting

- **Site still shows a parking/blank page:** old A records were not all deleted,
  or DNS has not propagated yet. Wait, then check with a DNS checker
  (select type **A** for `lightoftheworldfoundation.world` — you should see the
  four `185.199.x.x` addresses above).
- **"Domain is not properly configured" on GitHub:** re-check that the Host for
  the A records is **blank** (not `@`, not the full domain name) and that the
  `www` CNAME answer is exactly `leonkambasha.github.io`.
- **Enforce HTTPS greyed out:** normal until GitHub verifies DNS + issues the
  certificate. If it stalls for more than a day, remove the custom domain in
  Settings → Pages, type it again, and Save to restart verification.
- **Never add a wildcard record** (`*`) — GitHub warns this risks domain takeover.

## How updates work after launch

Edit/merge changes into `main` as usual — GitHub Pages rebuilds automatically,
usually within a minute.
