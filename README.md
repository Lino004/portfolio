# Portfolio de Mouhayad

Le code de [mhyad.com](https://mhyad.com) : un portfolio bilingue (français, anglais) avec projets, CV en trois profils, carte de visite 3D et formulaire de contact.

Vue 3 et TypeScript, rendus côté serveur **sans meta-framework** : Vite, Express et le renderer en flux de Vue.

_Bilingual portfolio, server-rendered with Vue 3, Vite and Express, no meta-framework. The documentation below is in French._

## Démarrer

Il faut Node 22.18+ ou 24.12+ (le serveur est un fichier TypeScript, exécuté sans build) et pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:5173, rechargement à chaud
```

Pour le build de production :

```sh
pnpm exec playwright install chromium   # une fois : il imprime les CV et les images
pnpm build
MAIL_TRANSPORT=console pnpm start       # les messages du formulaire ne partent pas
```

| Commande               | Rôle                                                               |
| ---------------------- | ------------------------------------------------------------------ |
| `pnpm build`           | Types, build client et serveur, puis PDF et images                 |
| `pnpm check`           | oxlint, ESLint et Prettier, sans correction                        |
| `pnpm type-check`      | vue-tsc                                                            |
| `pnpm test:unit --run` | Vitest                                                             |
| `pnpm test:e2e`        | Playwright, sur le serveur de développement                        |
| `CI=1 pnpm test:e2e`   | Playwright, sur le build de production, avec les tests de sécurité |
| `pnpm size`            | Budget de poids de l'accueil, après le build                       |

### Variables d'environnement

Aucune n'est nécessaire en développement.

| Variable                                       | Rôle                                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `PORT`                                         | Port d'écoute, 5173 par défaut                                                                         |
| `SITE_ENV`                                     | `production` autorise le référencement, la mesure d'audience et HSTS ; sinon tout est en `noindex`     |
| `SITE_URL`                                     | Origine des adresses canoniques et du sitemap, `https://mhyad.com` par défaut                          |
| `STATS_URL`                                    | Origine de l'instance GoatCounter ; ignorée hors production                                            |
| `MAIL_TRANSPORT`                               | `resend` ou `console` (envoi simulé). Par défaut `resend` avec `pnpm start`, `console` avec `pnpm dev` |
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | Obligatoires avec `resend` : sans elles, le serveur refuse de démarrer                                 |

## Déployer

L'image Docker contient le build, les PDF et les images. La CI la construit, la démarre comme sur le serveur, puis la publie sur `ghcr.io/lino004/portfolio`, étiquetée du sha du commit. Après une CI réussie sur `main`, [deploy.yml](.github/workflows/deploy.yml) la met en préproduction, puis en production une fois approuvée.

Sur le serveur, derrière un reverse proxy qui gère le TLS :

```
/srv/portfolio/
├─ compose.yaml, deploy.sh   copiés depuis deploy/
├─ preprod/.env              port local 8082
└─ production/.env           port local 8081
```

```sh
deploy.sh preprod <sha>   # déployer un commit, ou revenir à un précédent
deploy.sh preprod         # appliquer une modification du .env
```

Si la nouvelle image ne répond pas, le script relance la précédente. La clé SSH de GitHub Actions ne peut lancer que ce script. [deploy/goatcounter](deploy/goatcounter) contient la mesure d'audience et sa sauvegarde quotidienne.

## Architecture

```
navigateur ── GET /en/projects ──▶ server.ts (Express)
                                     ├─ /assets, /media      fichiers statiques
                                     ├─ /api/content/*       contenu en JSON
                                     ├─ POST /api/contact    validation, puis email
                                     └─ autre URL ──▶ src/entry-server.ts
                                           1. app, routeur et cache neufs pour la requête
                                           2. données de la route, puis statut HTTP
                                           3. envoi du <head>
                                           4. HTML en flux
                                           5. état JSON et modulepreload
navigateur ── src/entry-client.ts : relit l'état, puis hydrate
```

| Dossier                         | Contenu                                                          |
| ------------------------------- | ---------------------------------------------------------------- |
| `src/content/`                  | Projets, parcours et CV, en français et en anglais               |
| `src/i18n/`                     | Textes d'interface                                               |
| `src/server/`                   | Email, limitation de débit, QR code, vCard, sitemap, métadonnées |
| `src/router/`                   | Routes des deux langues, chargement des données                  |
| `src/views/`, `src/components/` | Pages et composants                                              |
| `src/assets/styles/`            | Variables des deux thèmes et styles                              |
| `scripts/`                      | Génération des PDF et images, budget de poids                    |
| `deploy/`                       | Configuration et script du serveur                               |
| `e2e/`                          | Tests Playwright                                                 |

## Décisions

- **Pas de meta-framework.** Le site a six vues et une source de données : le rendu serveur tient dans `server.ts` et `src/entry-server.ts`, et chaque étape reste lisible.
- **Une app par requête.** Routeur et cache sont créés dans une factory. Un état partagé au niveau d'un module mélangerait les données de deux visiteurs.
- **Le statut avant le flux.** Les données sont chargées avant le premier octet : une page inconnue répond un vrai 404.
- **La langue vient de l'URL.** Ni cookie ni redirection : une adresse donne toujours le même HTML.
- **Le contenu reste sur le serveur.** ESLint interdit de l'importer dans le code client, qui le reçoit par l'état de la page ou par l'API. Un projet n'est décrit qu'une fois ; l'accueil, la page Projets et les CV en dérivent.
- **Les CV en PDF sont imprimés depuis le site** au moment du build : il n'y a pas de second modèle à tenir à jour.
- **Utilisable sans JavaScript.** Navigation, filtres et téléchargements sont des liens. L'adresse email remplace le formulaire.
- **Peu de dépendances.** Six à l'exécution. L'appel à Resend, la limitation de débit et l'envoi des statistiques tiennent chacun dans un court fichier.
- **Mesure d'audience sans cookie**, avec une instance GoatCounter hébergée à part. Rien de ce qui est saisi dans le formulaire n'est transmis.

### Sécurité

La `Content-Security-Policy` n'autorise que les fichiers du site et le script de thème d'`index.html`, reconnu à son empreinte, calculée au démarrage. Les attributs `style` restent permis, car les composants y passent des variables CSS. La politique est absente en développement, où Vite injecte du code en ligne ; `CI=1 pnpm test:e2e` vérifie qu'aucune page ne l'enfreint.

### Accessibilité

axe analyse chaque page à chaque pull request, dans les deux thèmes et les deux langues, ainsi que le formulaire en erreur, le menu mobile et le verso de la carte.

## Performance

Lighthouse 13, profil mobile (processeur et réseau ralentis), sur le build de production servi en local, le 29 décembre 2026. Chaque fourchette couvre plusieurs mesures, en français et en anglais ; les écarts viennent de la charge de la machine.

| Page    | Performance | Accessibilité | Bonnes pratiques | SEO | LCP         | TBT        | CLS | Poids total |
| ------- | ----------- | ------------- | ---------------- | --- | ----------- | ---------- | --- | ----------- |
| Accueil | 97 à 100    | 100           | 100              | 100 | 0,8 à 1,1 s | 0 à 170 ms | 0   | 223 Kio     |
| Projets | 99 à 100    | 100           | 100              | 100 | 0,8 à 0,9 s | 0 à 140 ms | 0   | 238 Kio     |
| CV      | 99 à 100    | 100           | 100              | 100 | 0,8 à 0,9 s | 0 à 140 ms | 0   | 190 Kio     |
| Carte   | 97 à 100    | 100           | 100              | 100 | 0,8 à 0,9 s | 0 à 190 ms | 0   | 189 Kio     |

La CI échoue si l'accueil dépasse 76 ko de JavaScript ou 12 ko de CSS (gzip). Il en charge 72,4 et 10,3.
