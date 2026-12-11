# Eco-Bliss-Bath, tests automatisés

Dans ce projet, j'ai automatisé les tests de la boutique Eco Bliss Bath avec Cypress, avant sa mise en production. J'ai écrit des tests de l'API, des smoke tests, un test de sécurité sur la faille XSS de l'espace avis, et des tests fonctionnels sur la connexion et le panier.

# Prérequis

- Docker
- Node.js
- Chrome ou Firefox

# Installation

Je clone le projet, puis j'installe Cypress à la racine et les dépendances du frontend.
```
git clone https://github.com/Narcissussing/Eco-Bliss-Bath-V2.git
cd Eco-Bliss-Bath-V2
npm install
cd frontend
npm install
```

# Démarrage

Je démarre l'API et sa base de données depuis la racine du projet.
```
docker compose up -d
```

Je démarre le frontend dans un autre terminal.
```
cd frontend
npm start
```

L'application est sur http://localhost:4200 et le Swagger de l'API sur http://localhost:8081/api/doc.

# Lancer les tests

Les deux serveurs doivent tourner avant de lancer les tests.

Avec l'interface de Cypress :
```
npx cypress open
```

Dans le terminal :
```
npx cypress run --browser chrome
npx cypress run --browser firefox
```

Par défaut, l'interface de Cypress lance les fichiers un par un. J'ai ajouté `experimentalRunAllSpecs` dans `cypress.config.js` pour avoir le bouton « Run all specs » et tout lancer d'un coup :
```js
e2e: {
  baseUrl: "http://localhost:4200",
  experimentalRunAllSpecs: true,
  ...
}
```

Certains tests modifient le stock et le panier. Pour repartir d'une base propre, je supprime le dossier `mysql` et je relance Docker.
```
docker compose down
rm -rf mysql
docker compose up -d
```

# Rapport de tests

Le rapport est généré par `cypress-mochawesome-reporter` à chaque `npx cypress run`. Il se trouve dans `cypress/reports/html/index.html`, avec les captures des tests en échec.

# Organisation des tests

```
cypress/
├── e2e/
│   ├── smoke.cy.js     5 smoke tests
│   ├── api/            13 tests de l'API
│   ├── fonctionnel/    19 tests sur la connexion et le panier
│   └── securite/       2 tests sur la faille XSS
├── fixtures/           utilisateurs, produits et messages de l'application
└── support/            commandes réutilisables (connexion, vider le panier)
```
