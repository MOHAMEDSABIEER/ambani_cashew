---
description: How to deploy the application and connect a custom domain
---

# Deployment and Domain Setup

Follow these steps to get your site live on a custom domain.

## 1. Deploy to Hosting (Vercel/Netlify)
1. Push your code to a **GitHub** repository.
2. Sign in to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) using your GitHub account.
3. Select "New Project" and import your repository.
4. **Crucial:** Add your `VITE_GEMINI_API_KEY` in the "Environment Variables" section.
5. Click **Deploy**. Your site will be live at a temporary URL (e.g., `my-site.vercel.app`).

## 2. Connect Your Custom Domain
Once you have purchased a domain (from Namecheap, GoDaddy, etc.):

### Option A: Using CNAME/A Records (Keep your current Registrar)
1. Go to your Hosting Dashboard (Vercel/Netlify) -> **Domains**.
2. Add your domain (e.g., `www.yourdomain.com`).
3. The host will give you specific values:
   - **A Record:** Pointing to an IP address (e.g., `76.76.21.21`).
   - **CNAME Record:** Pointing to their server (e.g., `cname.vercel-dns.com`).
4. Log in to your domain registrar (Namecheap/GoDaddy) and go to **DNS Management**.
5. Replace the existing records with the ones provided by your host.

### Option B: Using Nameservers (Recommended for beginners)
1. Go to your Hosting Dashboard -> **Domains** -> **Add Domain**.
2. Select "Use Nameservers".
3. The host will give you 2-4 Nameservers (e.g., `ns1.vercel-dns.com`, `ns2.vercel-dns.com`).
4. In your domain registrar, find the **Nameservers** section and choose "Custom DNS".
5. Enter the nameservers provided by your host.

## 3. Propagation and SSL
- **Wait:** DNS changes can take **1 to 24 hours** to spread globally (propagation).
- **SSL:** Once the domain is connected, Vercel/Netlify will automatically generate a free SSL certificate (HTTPS) for you.

---
**Tip:** If you buy the domain *through* Vercel or Netlify, they handle all the DNS technicalities automatically!
