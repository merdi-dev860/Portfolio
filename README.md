# Portfolio — Merdi Yankole

Site statique (HTML / CSS / JS, aucune étape de build).

## Structure

- `index.html` : contenu (à propos, compétences, parcours, réalisations, formations, contact)
- `style.css` : styles
- `script.js` : menu mobile et animations
- `assets/` : photo et visuels des projets

## Tester en local

Ouvrir `index.html` dans le navigateur, ou :

```bash
npx serve .
```

## Déployer sur Vercel

1. Pousser ce dossier sur un dépôt GitHub.
2. Sur vercel.com : **Add New → Project**, importer le dépôt.
3. Framework Preset : **Other**, laisser Build Command et Output Directory vides.
4. **Deploy**.

Ou en ligne de commande depuis ce dossier :

```bash
npx vercel --prod
```
