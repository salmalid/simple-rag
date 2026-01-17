# RAG Chat Bot

Un système de Question-Réponse basé sur RAG qui indexe des fichiers locaux (JSON / Excel / PDF) et utilise Ollama pour la génération de réponses via Qdrant.

## Points clés
- **Recherche vectorielle adaptative** (Ollama embeddings + Qdrant)
-  **Uploader** via l’UI ou `POST /corpus/upload` (auto-classement des fichiers + indexation)
-  **Chat** propre (`POST /ask`) avec affichage des sources et fallback 
-  **Tests inclus** (Vitest + Supertest) pour travailler en TDD

## Démarrage express
```bash
cd simple-rag/backend
cp .env.example .env              # renseigne OLLAMA_URL + Qdrant
docker compose up --build         # au niveau racine
docker compose exec nodeapp npm run index   # importe les documents présents 
```
Interface : http://localhost:8000. Qdrant : http://localhost:6333/dashboard.

## Ajouter des documents
- UI : formulaire “Ajouter un document” (interface type Swagger, réponse JSON visible).
- API : `POST /corpus/upload` avec `multipart/form-data` → le serveur détecte l’extension, sauvegarde sous `corpus/{json|excel|pdf}` et relance l’indexation ciblée.
- Pour réindexer tout le corpus : `docker compose exec nodeapp npm run index`.

## Lancer les tests
```bash
cd backend
npm install
npm run test            # unitaires + routes (Vitest)
npm run test -- routes  # exemple pour ne lancer qu’un sous-dossier
```
Les specs sont rangées dans `tests/routes/` (Supertest) et `tests/services/` (unitaires). Les utilitaires communs peuvent vivre dans `tests/helpers/`.

---

## Informations du Projet

**Travail Pratique** : Génération IA et Ingénierie des Prompts  
**Réalisé par** : SALMA LIDAME - AI Engineer - ENSAJ  
**Email** : lidame.s006@ucd.ac.ma

### Technologies Utilisées
- **Backend** : Node.js, Express
- **Base de données vectorielle** : Qdrant
- **LLM** : Ollama (nomic-embed-text, llama3.2)
- **Formats supportés** : JSON, PDF, Excel (.xlsx, .xls)
- **Tests** : Vitest, Supertest
- **Containerisation** : Docker Compose