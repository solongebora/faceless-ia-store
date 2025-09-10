
# Faceless IA Store — Ready-to-deploy Starter

Ceci est un **projet Next.js** (React) minimal prêt à déployer sur Vercel / Netlify (avec functions). 
Il vend des produits digitaux (ebooks, templates) sans montrer de visage, intègre Stripe Checkout, et propose une API simple pour générer des prompts via OpenAI (ChatGPT).

**Livrables fournis ici :**
- code source (Next.js)
- endpoints serverless (pages/api) : /api/create-checkout-session, /api/generate-prompt
- exemples de produits statiques, landing page, CTA
- README avec étapes de déploiement et variables d'environnement à remplir

## Fonctionnalités
- Page d'accueil listant des produits digitaux
- Paiement via Stripe Checkout (serveurless function)
- Endpoint pour générer prompts (à connecter avec ta clé OpenAI)
- Facile à personnaliser: ajouter produits dans `data/products.json`

## Variables d'environnement (à renseigner avant déploiement)
- STRIPE_SECRET_KEY : ta clé secrète Stripe (sk_live_xxx)
- STRIPE_PUBLISHABLE_KEY : clé publique (pk_live_xxx)
- NEXT_PUBLIC_OPENAI_API_KEY : clé OpenAI (si tu veux utiliser le générateur de prompts)
- DOMAIN : ton domaine complet (ex: https://example.com) utilisé pour les retours après paiement

## Déploiement (Vercel recommandé)
1. Crée un repo GitHub et pousse ce dossier.
2. Dans Vercel, New Project -> import from GitHub.
3. Définis les Environment Variables dans Vercel (STRIPE_SECRET_KEY, STRIPE_PUBLISHABLE_KEY, NEXT_PUBLIC_OPENAI_API_KEY, DOMAIN).
4. Déploie. Le endpoint /api/create-checkout-session utilisera la clé Stripe côté serveur.
5. Configure Stripe Dashboard -> Produits pour matcher les product IDs (optionnel).

## Pour tester en local
1. `npm install`
2. crée un fichier `.env.local` avec :
```
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx
NEXT_PUBLIC_OPENAI_API_KEY=sk-xxx
DOMAIN=http://localhost:3000
```
3. `npm run dev`

---

Tu veux que je personnalise ce projet (branding, 30 Reels scripts, ManyChat flow exportable, funnels Zapier) et que je crée le zip final prêt à déployer avec tes textes (titre, description, pack) ? Dis-moi simplement le **nom de ta marque** et **3 phrases de description**, je les injecte automatiquement.
