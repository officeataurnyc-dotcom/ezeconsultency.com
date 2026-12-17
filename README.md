# EZE Consultancy website

A static website. No database, no admin login and no build step.

## Publish on GitHub Pages
1. Create a new public repository on GitHub.
2. GitHub accepts up to 100 files per browser upload, so do it in two rounds: first drag in the `assets` folder and commit, then drag in all the remaining files and commit. Upload everything **inside** this folder (so `index.html` is at the top level of the repository). If the hidden file `.nojekyll` does not upload, the site will still work.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. GitHub shows the website address on the same page after a short wait.

## Connect your own domain
1. In **Settings > Pages > Custom domain**, enter your domain and save.
2. At your domain company, add the DNS records GitHub lists in its "Managing a custom domain" guide.
3. When the check passes, turn on **Enforce HTTPS**.

## Receive contact form messages directly
By default the form opens the visitor's email app or WhatsApp with the message ready.
To receive messages straight from the website, create a form at formspree.io and paste its address
into `FORM_ENDPOINT` at the top of `assets/js/site.js`.

## Common edits
- Phone, email, address and text: edit the `.html` files. The header and footer are repeated in every page, so use "replace in all files" in your editor.
- Colors: the first lines of `assets/css/style.css`.
- Photos: replace a file in `assets/img` and keep the same name.
- Team page: `team.html`, `index.html` and `about.html` show department cards under the owner. Replace the photo, name, title, phone and email with each real person.
- Intro video: the About page links to the video on the old Netlify site. If you remove that site, put `eze-intro.mp4` in `assets` and update the link in `about.html`.

## Security
- Each page has a Content Security Policy that blocks scripts from other websites and inline scripts.
- Fonts, icons and photos are loaded from this website only.
- GitHub Pages cannot send custom security headers. The `_headers` file adds them if you host on Netlify or Cloudflare Pages instead.
- Turn on two-factor authentication for GitHub, your domain account and your email.

## Credits
Photos: Unsplash. Icons: Phosphor Icons (MIT). Fonts: Montserrat and DM Sans (SIL Open Font License).
Created by Engr Ataur Rahman.
