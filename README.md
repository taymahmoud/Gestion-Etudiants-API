# Gestion Étudiants API

## 1. Présentation

Student Management API est une API REST développée avec Node.js, Express.js, MongoDB et Mongoose. Elle permet de gérer les étudiants d'un établissement à travers plusieurs opérations. L'API utilise bcrypt pour protéger les mots de passe et JWT pour sécuriser l'accès aux fonctionnalités.

## 2. Fonctionnalités

- Inscription des utilisateurs.
- Connexion des utilisateurs.
- Hachage des mots de passe avec bcrypt.
- Authentification et protection des routes avec JWT.
- Ajouter un étudiant.
- Afficher la liste des étudiants.
- Consulter un étudiant par son identifiant.
- Modifier les informations d'un étudiant.
- Supprimer un étudiant.
- Chaque utilisateur gère uniquement les étudiants qu'il a créés.

## 3. Technologies utilisées

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- jsonwebtoken (JWT)
- dotenv
- Postman

## 4. Installation et configuration

### Installer les dépendances

```bash
npm install
```

### Configurer les variables d'environnement

Copier le fichier `.env.example` vers un nouveau fichier nommé `.env`.

Configurer les variables suivantes :

```env
PORT=3000
MONGODB_URI=votre_uri_mongodb
JWT_SECRET=votre_cle_secrete
JWT_EXPIRES_IN=1h
```

Remplacer `votre_uri_mongodb` par l'adresse de votre base MongoDB et `votre_cle_secrete` par une clé secrète personnelle.

**Important :** Le fichier `.env` ne doit jamais être publié sur GitHub.

### Démarrer le serveur

```bash
npm run dev
```

Le serveur démarre sur :

`http://localhost:3000`

## 5. Structure du projet

```text
Gestion-Etudiants-API/
│
├── Controllers/
│   ├── userController.js
│   └── studentController.js
│
├── Models/
│   ├── User.js
│   └── Student.js
│
├── Routes/
│   ├── userRouter.js
│   └── studentRouter.js
│
├── middleware/
│   └── authMiddleware.js
│
├── db/
│   └── connect.js
│
├── .env
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## 6. Modèles de données

### Modèle User

| Champ | Type | Description |
|---|---|---|
| name | String | Nom de l'utilisateur |
| email | String | Email obligatoire et unique |
| password | String | Mot de passe haché |
| role | String | Rôle de l'utilisateur |
| createdAt | Date | Date de création |
| updatedAt | Date | Date de modification |

### Modèle Student

| Champ | Type | Description |
|---|---|---|
| nom | String | Nom de l'étudiant |
| prenom | String | Prénom de l'étudiant |
| email | String | Email obligatoire et unique |
| telephone | String | Numéro de téléphone |
| classe | String | Classe de l'étudiant |
| dateNaissance | Date | Date de naissance |
| createdBy | ObjectId | Référence vers User |
| createdAt | Date | Date de création |
| updatedAt | Date | Date de modification |

**Relation :** Un utilisateur peut créer plusieurs étudiants. Chaque étudiant appartient à un seul utilisateur grâce au champ `createdBy`.

## 7. Endpoints API

Base URL : `http://localhost:3000`

### Authentification

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | /users/register | Public | Inscription |
| POST | /users/login | Public | Connexion et génération du JWT |

### Gestion des étudiants

Toutes les routes étudiants nécessitent un token JWT valide.

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | /students | JWT | Ajouter un étudiant |
| GET | /students | JWT | Afficher les étudiants |
| GET | /students/:id | JWT | Consulter un étudiant |
| PUT | /students/:id | JWT | Modifier un étudiant |
| DELETE | /students/:id | JWT | Supprimer un étudiant |

## 8. Exemples de requêtes avec Postman

### 1. Inscription

**Méthode :** POST

**URL :** `http://localhost:3000/users/register`

Body (JSON) :

```json
{
  "name": "Sara Ben Ali",
  "email": "sara@example.com",
  "password": "Sara123456"
}
```

### 2. Connexion

**Méthode :** POST

**URL :** `http://localhost:3000/users/login`

Body (JSON) :

```json
{
  "email": "sara@example.com",
  "password": "Sara123456"
}
```

Après la connexion, l'API retourne un token JWT.

### 3. Ajouter un étudiant

**Méthode :** POST

**URL :** `http://localhost:3000/students`

Header :

`Authorization: Bearer VOTRE_TOKEN`

Body (JSON) :

```json
{
  "nom": "Ben Ali",
  "prenom": "Sara",
  "email": "sara.etudiant@example.com",
  "telephone": "20123456",
  "classe": "DSI2",
  "dateNaissance": "2005-04-12"
}
```

### 4. Afficher les étudiants

**Méthode :** GET

**URL :** `http://localhost:3000/students`

Header :

`Authorization: Bearer VOTRE_TOKEN`

### 5. Consulter un étudiant

**Méthode :** GET

**URL :** `http://localhost:3000/students/ID_ETUDIANT`

Header :

`Authorization: Bearer VOTRE_TOKEN`

### 6. Modifier un étudiant

**Méthode :** PUT

**URL :** `http://localhost:3000/students/ID_ETUDIANT`

Header :

`Authorization: Bearer VOTRE_TOKEN`

Body (JSON) :

```json
{
  "classe": "DSI3",
  "telephone": "22123456"
}
```

### 7. Supprimer un étudiant

**Méthode :** DELETE

**URL :** `http://localhost:3000/students/ID_ETUDIANT`

Header :

`Authorization: Bearer VOTRE_TOKEN`

## 9. Codes de réponse HTTP

| Code | Signification |
|---|---|
| 200 | Opération réussie |
| 201 | Ressource créée avec succès |
| 400 | Données invalides |
| 401 | Authentification absente ou invalide |
| 403 | Accès interdit |
| 404 | Ressource introuvable |
| 409 | Email déjà utilisé |
| 500 | Erreur interne du serveur |

## 10. Sécurité

- Les mots de passe sont hachés avec bcrypt.
- Les mots de passe ne sont jamais retournés dans les réponses de l'API.
- Les routes de gestion des étudiants sont protégées par JWT.
- Les tokens possèdent une durée de validité limitée.
- Chaque utilisateur accède uniquement à ses propres étudiants.
- Les informations sensibles sont stockées dans le fichier `.env`, exclu de GitHub.

## 11. Tests réalisés

Les tests de l'API sont effectués avec Postman :

- Inscription d'un utilisateur.
- Refus d'un email déjà utilisé.
- Connexion avec des identifiants valides.
- Refus d'un mot de passe incorrect.
- Accès à une route protégée avec un token valide.
- Refus d'une requête sans token.
- Refus d'un token invalide.
- Ajout, consultation, modification et suppression d'un étudiant.
- Vérification des données invalides.
- Vérification d'un étudiant inexistant.

## 12. Conclusion

Student Management API permet de gérer les étudiants de manière simple et sécurisée. Elle facilite les opérations CRUD et protège les données grâce à l'authentification JWT et au hachage des mots de passe avec bcrypt.