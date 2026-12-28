# Sb studio web

Site vitrine statique en français pour **Sb studio web**, publié sur GitHub Pages.

## Lancer le site en local

Le site n'a pas de serveur applicatif ni de dépendance d'exécution. Depuis la racine du dépôt, lancez :

```sh
python3 -m http.server 8000
```

Ouvrez ensuite <http://localhost:8000>.

## Vérifications

Node.js 24 ou supérieur est nécessaire pour exécuter les vérifications intégrées, sans installer de dépendance :

```sh
npm run lint
npm run check
npm test
```

`npm run lint` vérifie la syntaxe JavaScript. `npm run check` vérifie les liens internes, les identifiants HTML, les ressources locales et les principales protections statiques. `npm test` couvre la validation du formulaire et la construction de l'e-mail.

## Déploiement GitHub Pages

Le site est hébergé à <https://sb-web-studio.github.io/sb-studio-web/>. La source Pages est la branche `main`, dossier `/ (root)`. GitHub Pages lance automatiquement le build et le déploiement après chaque mise à jour de `main`; le workflow `Static site checks` exécute séparément les contrôles HTML et tests du formulaire.

Pour configurer un nouveau dépôt : **Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save**.

## Structure

- `index.html` : contenu, métadonnées SEO, données structurées et formulaire.
- `favicon.svg` : icône du site.
- `style.css` : identité visuelle, responsive design et états d'accessibilité.
- `script.js` et `contact-form.mjs` : navigation, animations, validation et préparation du lien `mailto:`.
- `tests/` et `scripts/` : tests du formulaire et contrôles statiques.
- `robots.txt` et `sitemap.xml` : ressources de référencement.
- `.github/workflows/site-checks.yml` : contrôles continus.
- `.github/dependabot.yml` : mises à jour hebdomadaires des Actions et dépendances npm.

## Formulaire et données

Le formulaire reste entièrement statique. Après validation, il prépare un e-mail adressé à `sbeldjoudi859@gmail.com` et ouvre l'application de messagerie du visiteur. Aucun formulaire ni renseignement n'est envoyé à un serveur ou enregistré par le site. Le numéro de téléphone est facultatif.

Les photos de présentation sont chargées depuis Unsplash avec des tailles adaptées, une livraison automatique de format (`auto=format`) et le chargement différé des visuels sous la ligne de flottaison. Les polices sont chargées depuis Google Fonts.

## Sécurité et limites de l'hébergement

Une politique CSP et une politique `Referrer-Policy` sont définies par métadonnées HTML. Le site n'utilise pas de secret, backend, base de données ni dépendance JavaScript externe. Les valeurs du formulaire sont validées puis encodées dans le lien `mailto`; elles ne sont jamais injectées dans le DOM comme HTML.

GitHub Pages ne permet pas de définir des en-têtes HTTP arbitraires pour ce site. En conséquence, `X-Frame-Options`, `frame-ancestors`, `Permissions-Policy` et `X-Content-Type-Options` ne peuvent pas être ajoutés de manière fiable depuis une balise meta et ne sont pas présentés comme actifs. La CSP meta n'applique pas `frame-ancestors`; une protection anti-iframe nécessite un hébergeur ou proxy qui permet de configurer les en-têtes HTTP.

## Avant une exploitation commerciale

- Vérifiez les coordonnées, textes et liens de réseaux sociaux.
- Remplacez les concepts de portfolio par des visuels et réalisations autorisés.
- Ajoutez des mentions légales et une politique de confidentialité adaptés à votre situation.
- Les exemples de portfolio actuels sont des concepts, pas des références clients.
