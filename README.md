# omkai.dev — Reels Resource Vault & Playbooks

Mobile-first link-in-bio hub and Gumroad storefront for **`@omkai.dev`**.

## Quick Update (When You Post a New Reel)
1. **Option A — Built-in Manager:** Open your live site with `?manage=1` (or click **Add or manage resources** in the footer), add your new tool, prompt, or Gumroad product, and click **Download resources.js**.
2. **Option B — Direct Edit:** Edit `data/resources.js` directly.
3. Replace `data/resources.js` in this folder and redeploy:
   ```powershell
   vercel --prod
   ```
   *(If you later connect this folder to a GitHub repo in Vercel, every `git push` deploys automatically.)*

## Deep Links for Reel Captions & Pinned Comments
- `#zero-credit-3d-reels` — Zero-Credit 3D Reels Playbook ($5)
- `#coded-3d-shorts` — Coded Cel-Shaded 3D Shorts Playbook ($1)
- `#autopilot` — Expands the swipeable Reels Autopilot overview
- `#open-ultron` — Expands the OpenUltron 1-paste setup prompt
- `#unslop` — Expands the `/unslop` install block
- `#markdown` — Expands the MarkItDown CLI commands
- `?k=KEYWORD` — Filters the stack to a reel keyword automatically
