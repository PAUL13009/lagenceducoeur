# Instructions de démarrage

Le projet Next.js est configuré, mais il y a un problème de permissions avec node_modules.

## Solution recommandée

Exécutez ces commandes dans votre terminal (pas dans Cursor) :

```bash
cd /Users/paulnogaro/Desktop/lagence-du-coeur

# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json .next

# Réinstaller les dépendances
npm install

# Démarrer le serveur
npm run dev
```

Ensuite, ouvrez http://localhost:3000 dans votre navigateur.

## Si le problème persiste

Si vous obtenez toujours une erreur "Operation not permitted", essayez :

1. Vérifier les permissions du dossier :
   ```bash
   ls -la /Users/paulnogaro/Desktop/lagence-du-coeur
   ```

2. Réinstaller avec des permissions complètes :
   ```bash
   sudo chown -R $(whoami) /Users/paulnogaro/Desktop/lagence-du-coeur
   npm install
   ```

3. Ou utiliser Yarn à la place :
   ```bash
   yarn install
   yarn dev
   ```

