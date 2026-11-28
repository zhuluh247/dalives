# Oni Abiodun Ebenezer — Portfolio (SEO-optimised static build)

Static build with structured data (JSON-LD), sitemap, robots.txt, and Open Graph image tags — ready for Google indexing.

## What's new in this version (SEO additions)

- **JSON-LD Person schema** — tells Google this is a real person, with name, DOB, nationality, job title, education, band membership, and Instagram. This is what triggers Google's Knowledge Panel when someone searches "Oni Abiodun Ebenezer".
- **JSON-LD MusicGroup schema** — links Oni to the Odunayo Akintomide Band.
- **JSON-LD ImageObject schema** — explicitly tags the hero photo as belonging to this person, which helps it appear in Google Images for name searches.
- **sitemap.xml** — lists every image on the site with descriptive captions so Google Images can index them.
- **robots.txt** — invites all crawlers in and points to the sitemap.
- **Open Graph image tags** — WhatsApp / Twitter / Facebook link previews will now show Oni's photo + name + bio.
- **Canonical URL** — tells Google this is the one true version of the page.
- **Improved image alt text** — every photo now has a descriptive alt including the name, song title, and artist.

## Files

```
.
├── index.html              # Pre-rendered page with all SEO tags
├── robots.txt              # Invites Google in + points to sitemap
├── sitemap.xml             # Lists page + every image with captions
├── .nojekyll               # Bypasses Jekyll processing on Render
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── portfolio/          # 9 compressed photos
```

## Deploy

Same as before — push to GitHub, deploy on Render as a Static Site with **Publish Directory = `.`**.

## IMPORTANT — After deploy, do these manual steps to actually appear on Google

### 1. Register on Google Search Console (5 minutes, free)

1. Go to <https://search.google.com/search-console>
2. Sign in with your Google account.
3. Click "Add property" → choose "URL prefix" → paste your Render URL: `https://dalivebeats.com/`
4. Verify ownership — Render makes this easy:
   - In Search Console, choose "HTML tag" verification method.
   - It gives you a `<meta name="google-site-verification" content="..." />` tag.
   - **Edit `index.html`** in this folder, add that tag inside `<head>`, commit, push to GitHub. Render redeploys.
   - Click "Verify" in Search Console.
5. Once verified, click **"Sitemaps"** in the left sidebar → enter `sitemap.xml` → submit.

### 2. Request indexing of your homepage (1 minute)

1. In Search Console, paste your full URL `https://dalivebeats.com/` in the top search bar.
2. Click **"Request Indexing"**.
3. Google will usually crawl it within 24–48 hours.

### 3. Custom domain — already set ✅

Your custom domain `dalivebeats.com` is already wired into this build (canonical URL, sitemap, JSON-LD all point to it). Just make sure in Render → Settings → Custom Domains that `dalivebeats.com` is listed and DNS is verified.

When someone searches for Oni, Google will index `https://dalivebeats.com/` (not the onrender subdomain).

### 4. Build backlinks (most important ranking factor)

Google ranks sites by how many other sites link to them. Get links from:
- **Instagram bio** — put your site URL in Oni's @dalivebeats Instagram bio (use a URL shortener like bit.ly if you want to track clicks).
- **Band's social media** — ask if the Odunayo Akintomide Band can list both portfolio URLs on their Instagram/Facebook.
- **YouTube descriptions** — if there are live performance videos on YouTube, put the portfolio URL in the description.
- **Music platforms** — Apple Music, Audiomack, Boomplay, Spotify artist pages often allow a website link in the bio.
- **Wikipedia** — only if the artiste meets Wikipedia's notability guidelines (probably not yet, but worth keeping in mind for later).

### 5. Get the photos into Google Images

- The `sitemap.xml` already lists every photo with captions.
- After Search Console verification, go to **"Images"** → **"Sitemap"** to confirm Google found them.
- Use the same photos on Instagram with the same captions — Google indexes Instagram images too.

## Timeline — be realistic

| Step | Time to show results |
|---|---|
| Deploy + verify on Search Console | 1 day |
| Submit sitemap + request indexing | 1–3 days for homepage to appear |
| First appearance in Google search for exact name | 1–2 weeks |
| Solid ranking for name search | 2–4 weeks |
| Photos showing in Google Images | 2–6 weeks |
| Knowledge Panel (the right-side info box) | 1–3 months (requires enough structured data + backlinks) |
| Ranking for "Odunayo Akintomide Band" | 2–6 months (depends on competition) |

## Customising the SEO data later

- **Change the canonical URL / sitemap URL** — search for `dalivebeats.com` in both `index.html` and `sitemap.xml` and replace with your custom domain.
- **Update Instagram link in structured data** — search for `dalivebeats` in `index.html`.
- **Add more sameAs links** — in the JSON-LD Person schema, add YouTube channel, Spotify artist URL, Apple Music URL etc. when available.

## Validate the structured data

After deploy, paste your Render URL into Google's Rich Results test:
<https://search.google.com/test/rich-results>

You should see "Person" detected with all the details. If anything fails, it'll tell you exactly what to fix.
