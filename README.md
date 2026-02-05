# CodeArena

**CodeArena** est un projet **full-stack** permettant aux utilisateurs de :  
- S’inscrire et se connecter  
- Visualiser un classement basé sur leurs points  

Technologies utilisées :  
- **Backend** : Node.js, Express, MariaDB, bcrypt  
- **Frontend** : React
- **Sécurité** : hachage des mots de passe et emails avec bcrypt, CORS configuré  

---

## Fonctionnalités

- Inscription des utilisateurs avec mot de passe et email sécurisés  
- **Validation du login côté serveur** : le serveur vérifie si le mot de passe et l’utilisateur sont corrects  
- Affichage du top 10 des utilisateurs par points  
- Communication frontend-backend via API REST  

---

## Limitations actuelles / Fonctionnalités à venir

- **Pas de véritable connexion persistante** : le login est validé côté serveur mais aucune session ou token n’est généré pour connecter l’utilisateur  
- **Pas de défis** : il n’est pas encore possible de créer des défis ou de gagner des points  
- Validation et gestion des erreurs côté frontend à améliorer  
- Gestion des sessions, JWT ou cookies pour la connexion persistante  

---

## Prérequis

- Node.js
- MariaDB

---

## Backend (Express)

### Installation

1. Aller dans le dossier backend :  
```bash
cd backend
```

Installer les dépendances :

```bash
npm install
```

Créer un fichier .env avec vos variables :


PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=motdepasse
DB_NAME=codearena


Lancer le serveur :

```bash
node index.js
```

Le serveur écoute sur le port défini dans .env.

Frontend

Aller dans le dossier frontend :
```bash
cd frontend
```

Installer les dépendances :
```bash
npm install
```

Lancer le front :
```bash
npm start
```

Le front sera accessible par défaut sur http://localhost:5173.
