# 上線步驟 Setup — showcase (crogerwu.github.io/showcase) + new Firebase (c.roger.wu)

Decision (2026-12-17): subpath site `https://crogerwu.github.io/showcase/` (repo name `showcase`, chosen 2026-12-17 over the root-repo name), new Firebase
project under c.roger.wu@gmail.com, sign-in + invite-code co-editing,
public showcase; AI may negotiate within the owner-set floor, every offer notifies the owner, who tracks all threads and can close (落槌), pause AI, or step in anytime.

Code in this folder is ready: `index.html`, `firebase-config.js` (empty),
`firebase-sync.js`, `firestore.rules`. Until the config is filled, the site
runs in local demo mode.

## Only Roger can do these two creations
(Muse's GitHub App cannot create repositories — 403, same as Familienbudget.
Firebase project creation needs signing in as c.roger.wu@gmail.com.)

### 1. GitHub repository (root site)
1. Sign in to GitHub as **crogerwu**.
2. New repository, name exactly **`showcase`**, **Public**, empty
   (no README/.gitignore/license).
3. In the Muse GitHub App repository selection, add `showcase`
   so Muse can push.
4. After Muse pushes: repo Settings → Pages → Deploy from a branch →
   `main` / `/ (root)` → Save. Site: https://crogerwu.github.io/showcase/

### 2. Firebase project (c.roger.wu)
1. Open Firebase Console signed in as **c.roger.wu@gmail.com**.
2. Create project, e.g. **`roger-wu-showcase`** (Analytics optional/off).
3. Register a **Web app**, copy its config values → give them to Muse
   (they are public identifiers, safe to paste) or paste into
   `firebase-config.js`.
4. Authentication → enable **Google** sign-in; add authorized domain
   **`crogerwu.github.io`**.
5. Firestore → create database, location **europe-west3 (Frankfurt)**,
   production mode; publish the rules from `firestore.rules`.

## Then Muse does
- Fill `firebase-config.js`, push to `crogerwu/showcase`, verify Pages live.
- Verify: public showcase loads signed-out; Google sign-in creates a space
  and shows its invite code; a second account joins with the code and
  co-edits; drafts/internal notes are not publicly readable; published
  item appears publicly with "contact owner" only.
- First real items entered together; demo items removed.
- Negotiation (phase 2): buyer offers create `spaces/{sid}/threads/{tid}`
  (rules already allow create-only for published items). An AI worker
  (Cloudflare Worker pattern, as Familienbudget) replies within the
  member-only floor price, never reveals floor/address/payment, notifies
  the owner per offer (email first; WhatsApp optional), and the workspace
  tracker lets the owner close / pause / take over. Demo of this flow is
  already in index.html (local only).
