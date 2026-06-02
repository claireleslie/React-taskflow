taskflow/
├── server/                  ← Ce dossier (Back-End Node.js)
│   ├── config/
│   │   └── db.js            ← Connexion MongoDB (Jalon 2)
│   ├── controllers/
│   │   └── taskController.js ← Logique métier (Jalon 3)
│   ├── models/
│   │   └── Task.js          ← Schéma Mongoose (Jalon 2)
│   ├── routes/
│   │   └── taskRoutes.js    ← Routes RESTful (Jalon 3)
│   ├── .env                 ← Variables d'environnement (NE PAS COMMITER)
│   ├── .env.example         ← Modèle de configuration
│   ├── .gitignore
│   ├── package.json
│   └── server.js            ← Point d'entrée (Jalon 1 + 4)
└── client/                  ← Projet React (Front-End)
    └── src/
        └── App.jsx          ← Intégration Full-Stack (Jalon 5)

        # Sur Windows (MongoDB installé en tant que service)
net start MongoDB

# Sur Linux/macOS
sudo systemctl start mongod
# ou
mongod --dbpath /data/db

MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/taskflow

# Se placer dans le dossier server
cd server

# Installer les dépendances
npm install

# Copier le fichier d'environnement et configurer
cp .env.example .env
# Éditer .env selon votre configuration

# Lancer en mode développement (nodemon)
npm run dev

# Ou en production
npm start

GET http://localhost:5000/api/ping
→ { "message": "Serveur TaskFlow operationnel" }

# Se placer dans le dossier client
cd client

# Installer les dépendances
npm install

# Lancer le serveur de développement  Vite
npm run dev