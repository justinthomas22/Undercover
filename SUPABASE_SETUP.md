# Configurer les comptes et les mots personnels

L’application reste hébergée comme site statique sur GitHub Pages. Supabase fournit les comptes et stocke les paires de mots privées de chaque utilisateur.

## 1. Créer le projet Supabase

Crée un projet sur [supabase.com](https://supabase.com), puis ouvre **SQL Editor** et exécute le contenu de [`supabase/schema.sql`](./supabase/schema.sql). La table applique des règles RLS : un compte ne peut lire, ajouter, modifier ou supprimer que ses propres paires.

## 2. Ajouter la configuration publique

Dans **Project Settings → API**, récupère le **Project URL** et la **Publishable key** (`sb_publishable_...`). Remplis `url` et `publishableKey` dans [`supabase-config.js`](./supabase-config.js).

Ces deux valeurs sont destinées au navigateur et seront visibles sur le site. **N’utilise jamais une clé `service_role` ou une clé secrète dans ce fichier** : les règles RLS protègent les données.
Le client JavaScript Supabase est chargé depuis jsDelivr seulement si ces deux champs sont remplis.

## 3. Autoriser les URL de connexion

Dans **Authentication → URL Configuration** :

- définis le **Site URL** sur l’URL GitHub Pages, par exemple `https://ton-nom.github.io/ton-depot/` ;
- ajoute cette même URL comme URL de redirection autorisée ;
- active le fournisseur **Email**.

La création de compte peut demander une confirmation par e-mail selon les réglages Supabase. L’adresse de redirection après confirmation doit aussi être autorisée ici.

## 4. Publier et tester

Publie les fichiers du projet à la racine du dépôt GitHub et active **Settings → Pages** pour la branche et le dossier concernés. Pour tester l’authentification localement, utilise un serveur HTTP local plutôt que d’ouvrir directement `index.html` en `file://`, puis autorise son URL dans la configuration Supabase.

Les comptes et les paires personnelles sont synchronisés par Supabase. Les scores et l’historique des paires jouées restent, eux, enregistrés localement dans le navigateur.
