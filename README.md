# KAIWALYAAI website

A responsive, premium dark-theme personal technology website. Built with plain HTML, CSS and JavaScript; no build step or paid framework required.

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser. For best local testing, use VS Code + the Live Server extension.

## Update your information
Edit `content.js`:
- `profile`: email, LinkedIn and GitHub links.
- `blogs`: add/edit blog cards. Set `url` to the article URL.
- `projects`: update your AI/engineering projects and technology tags.
- `apps`: add your applications and their status.
- `materials`: link notes, PDFs, repositories or learning resources.

The About paragraph is in `index.html`; edit it directly. Before publishing, replace placeholder email/social links and review every project description. Do not publish confidential employer/client details.

## Free hosting with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a **public** repository named `YOUR-USERNAME.github.io`.
3. Upload all files and folders from this extracted project to the repository root (make sure `index.html` is at root).
4. Open repository **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
6. Wait for deployment. Your site will be at `https://YOUR-USERNAME.github.io`.

GitHub Pages is free for public repositories and supports custom domains. Your repository and site are public, so do not upload private documents, secrets, API keys or personal data you do not want public.

## Optional custom domain
Buy a domain only after checking the renewal price (not just the first-year offer). Add the domain under **Settings → Pages → Custom domain**, then configure the DNS records at your registrar according to GitHub's current custom-domain instructions. Enable **Enforce HTTPS** when available. Domain pricing varies, so check the final annual renewal cost to stay within your ₹1,000/year target.

## Alternative: Cloudflare Pages
You can also connect the GitHub repository to Cloudflare Pages and deploy it as a static site. The free tier has published usage limits; check the current Cloudflare Pages limits before relying on it for a high-traffic site.

## Important limitations
This is a static website. It does not include a server-side database, login, comments, newsletter backend or admin CMS. You can update the content in `content.js` and push the change to GitHub. For a blog article, create a public article URL and set it in the corresponding blog entry. A future version can add Markdown-based posts or a headless CMS.
