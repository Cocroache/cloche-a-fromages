# 🧀 La Cloche à Fromages
 
Site vitrine d'une fromagerie artisanale : page d'accueil avec les nouveautés, catalogue des fromages disponibles, fiche détaillée de chaque fromage et page de la boutique. Les données viennent d'une base PostgreSQL, interrogée avec l'ORM Sequelize.
 
## Technologies
 
| Outil | Rôle |
|---|---|
| **Node.js** | exécute le JavaScript côté serveur |
| **Express 5** | serveur web, routes et contrôleurs |
| **EJS** | vues HTML dynamiques et partials |
| **PostgreSQL** | base de données |
| **Sequelize 6** | ORM : modèles (classes), associations et requêtes |
 
## Prérequis
 
- [Node.js](https://nodejs.org/) version 20.6 ou plus récente (pour l'option `--env-file`)
- [PostgreSQL](https://www.postgresql.org/download/) avec l'outil en ligne de commande `psql`
 
## Installation
 
### 1. Cloner le dépôt
 
```bash
git clone git@github.com:Cocroache/cloche-a-fromages.git
cd cloche-a-fromages
```
 
### 2. Installer les dépendances
 
```bash
npm install
```
 
### 3. Créer l'utilisateur et la base PostgreSQL
 
Se connecter à PostgreSQL avec le super-utilisateur :
 
```bash
psql -U postgres
```
 
Puis, dans psql :
 
```sql
CREATE ROLE fromage WITH LOGIN PASSWORD 'fromage';
CREATE DATABASE fromage OWNER fromage;
\q
```
 
### 4. Configurer les variables d'environnement
 
Copier le fichier d'exemple :
 
```bash
cp .env.example .env
```
 
Puis renseigner les valeurs dans `.env` :
 
```env
PORT=3000
PG_URL=postgres://fromage:fromage@localhost:5432/fromage
```
 
> Le fichier `.env` contient le mot de passe de la base : il n'est jamais envoyé sur GitHub (il est listé dans `.gitignore`).
 
### 5. Créer les tables et les remplir
 
```bash
npm run db:seed
```
 
Le script supprime puis recrée les 4 tables, et les remplit avec les données de `data/cheeses.json`. À la fin, il doit afficher :
 
```
10 régions, 7 caractéristiques, 15 fromages
```
 
## Lancer le projet
 
```bash
npm run dev
```
 
Puis ouvrir [http://localhost:3000](http://localhost:3000). Le serveur redémarre automatiquement à chaque modification d'un fichier.
 
## Scripts
 
| Commande | Ce qu'elle fait |
|---|---|
| `npm run dev` | lance le serveur en mode développement (rechargement automatique) |
| `npm run db:create` | supprime et recrée les tables, **vides** |
| `npm run db:seed` | supprime et recrée les tables, puis les remplit avec les données du JSON |
 
> ⚠️ `db:create` et `db:seed` effacent toutes les données existantes : à utiliser uniquement en développement.
 
## Pages
 
| Adresse | Contenu |
|---|---|
| `/` | accueil : les 3 derniers fromages ajoutés |
| `/fromages` | catalogue : tous les fromages disponibles, par ordre alphabétique |
| `/fromages/:id` | fiche d'un fromage : région, lait, prix, caractéristiques, disponibilité |
| `/boutique` | informations sur la boutique |
 
Une adresse inconnue ou un fromage inexistant affiche une page **404** ; une erreur de base de données affiche une page **500**.
 
## Organisation du projet
 
```
cloche-a-fromages/
├── app/
│   ├── controllers/   # logique des pages
│   ├── middelewares/  # 404 et 500
│   ├── models/        # modèles Sequelize + associations (index.js)
│   └── routes/        # routes Express
├── data/
│   └── cheeses.json   # données de départ
├── docs/              # conception (MCD, MLD, modèles) et demande client
├── public/            # CSS, JS et images
├── scripts/
│   ├── create-tables.js
│   └── seed.js
├── views/             # vues EJS et partials
├── .env.example
└── index.js           # point d'entrée du serveur
```
 