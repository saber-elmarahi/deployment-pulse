# Déploiement live — script pas-à-pas

App de démo : **Deployment Pulse** (React + Vite). Carte sombre, accent vert,
horodatage de build affiché à l'écran — pratique pour montrer visuellement
qu'un nouveau déploiement a bien eu lieu.

---

## 0. Avant la session (à faire hors live, 5 min)

```bash
# Si pas encore fait : créer un repo GitHub vide nommé "deployment-pulse"
# puis dans le dossier demo-app :
git remote add origin https://github.com/<ton-compte>/deployment-pulse.git
git branch -M main
git push -u origin main
```

Installer la CLI Vercel (à faire avant la démo, l'installation prend du temps
et n'a pas d'intérêt à montrer en direct) :

```bash
npm install -g vercel
vercel login
```

`vercel login` ouvre le navigateur pour l'authentification — fais-le avant,
pas devant l'équipe.

---

## PARTIE A — Déploiement via la CLI (le plus impressionnant en live)

### A1. Lancer l'app en local (montrer que ça tourne avant de déployer)

```bash
cd demo-app
npm install
npm run dev
```

→ Ouvrir `http://localhost:5173`, montrer la carte "Deployment Pulse".
Cliquer sur le bouton "Envoyer un pulse" pour montrer que c'est interactif.

### A2. Premier déploiement

```bash
vercel
```

La CLI pose quelques questions — réponses à donner en live :

| Question | Réponse |
|---|---|
| Set up and deploy? | `Y` |
| Which scope? | (ton compte/équipe) |
| Link to existing project? | `N` |
| Project name? | `deployment-pulse` (Enter) |
| Directory? | `./` (Enter) |
| Override settings? | `N` |

Vercel détecte automatiquement Vite, build, et donne une URL `*.vercel.app`
en quelques secondes. **Ouvrir l'URL devant l'équipe.**

### A3. Montrer un changement → redéploiement

En live, modifier une ligne dans `src/App.jsx`, par exemple le texte du
`<h1>`, puis :

```bash
vercel --prod
```

Recharger l'URL prod → le changement est visible. Bon moment pour souligner
que `BUILD_TIME` dans le code change aussi à chaque build, preuve visuelle
qu'on regarde bien un nouveau déploiement.

---

## PARTIE B — Déploiement via l'interface web (plus visuel pour l'équipe)

### B1. Import du projet

1. Aller sur **vercel.com/new**
2. "Import Git Repository" → sélectionner `deployment-pulse`
3. Vercel détecte le framework (**Vite**) automatiquement — montrer l'écran
   de config (Build Command, Output Directory pré-remplis)
4. Cliquer **Deploy**

→ Montrer l'écran de build en direct (logs qui défilent), puis l'écran de
succès avec confettis et l'URL.

### B2. Preview Deployment via une PR

```bash
git checkout -b feature/demo-preview
```

Modifier un texte dans `App.jsx` (ex: changer "Ça tourne sur Vercel" en
"Ça tourne en Preview"), puis :

```bash
git add -A
git commit -m "demo: preview deployment"
git push -u origin feature/demo-preview
```

Ouvrir une Pull Request sur GitHub → Vercel poste automatiquement un
commentaire avec l'URL de preview unique. **Cliquer le lien depuis la PR**,
montrer que c'est un déploiement séparé de la prod.

### B3. Domaine custom (si le temps permet)

Dans le dashboard du projet → **Settings → Domains** → ajouter un domaine.
Vercel affiche les enregistrements DNS à configurer. Si le domaine est déjà
sur Cloudflare : ajouter un enregistrement CNAME chez Cloudflare pointant
vers `cname.vercel-dns.com`, mode "DNS only" pour ce premier test (le mode
proxy orange peut être montré ensuite, en lien avec la slide Cloudflare).

---

## Filet de sécurité

- Si le wifi de la salle est capricieux : le build local (`npm run dev`)
  fonctionne sans connexion, seul le déploiement a besoin du réseau.
- Si `vercel` CLI demande une ré-authentification en plein live : avoir
  l'onglet `vercel.com/new` déjà ouvert en backup pour basculer sur la
  Partie B sans perdre de temps.
- Garder un onglet déjà déployé en avance (ce matin par exemple) en cas de
  problème réseau, pour au moins montrer le résultat final même si le live
  échoue.
