# One-time backend setup (free, about 15 minutes)

You need this for the admin login, devices, change password and the contact inbox.

1. Sign up free at https://dash.cloudflare.com
2. Left menu: **Workers & Pages** > **Create** > **Create Worker**. Name it `portfolio-api`, click **Deploy**.
3. Click **Edit code**. Delete everything, paste all of `worker/worker.js`, click **Deploy**.
4. Left menu: **Storage & Databases** > **KV** > **Create a namespace**, name it `portfolio`.
5. Back in your Worker: **Settings** > **Bindings** > **Add** > **KV namespace**. Variable name: `KV`. Choose `portfolio`. Save.
6. Same page, **Variables and Secrets** > **Add**:
   - `GH_TOKEN` (type **Secret**): your GitHub token (Contents: Read and write)
   - `REPO` (Text): `yourusername/yourrepo`
   - `BRANCH` (Text): `main`
   - `SITE_ORIGIN` (Text): `https://yourusername.github.io` (no slash at the end)
   Click **Deploy** after adding them.
7. Copy your Worker address (looks like `https://portfolio-api.yourname.workers.dev`).
8. On GitHub open `data/config.json`, click the pencil icon, replace the content with `{"api":"YOUR WORKER ADDRESS"}`, and commit.
9. Open `/admin/` on your site and create your username and password.
