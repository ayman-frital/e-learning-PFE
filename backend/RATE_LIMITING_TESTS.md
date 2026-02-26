# Tests du Rate Limiting

Vous pouvez tester les limiteurs de taux implémentés en utilisant les scripts ci-dessous.

## Prérequis

1. Assurez-vous que le serveur MongoDB est en cours d'exécution
2. Démarrez le serveur backend: `npm run dev`
3. Installez `curl` ou utilisez Postman/Insomnia

## Tests

### 1. Test du Rate Limiter Global (100 requêtes / 15 min)

```bash
# Faire plusieurs requêtes GET - après 100 requêtes, vous recevrez 429
for i in {1..105}; do 
  curl -i http://localhost:5000/api/communities/subcategories
done
```

**Résultat attendu:**
- Les 100 premières requêtes: `HTTP/1.1 200 OK`
- À la 101e requête: `HTTP/1.1 429 Too Many Requests`

### 2. Test du Auth Limiter (5 requêtes / 15 min)

```bash
# Tenter 6 connexions - la 6e sera rejetée
for i in {1..6}; do 
  echo "Tentative $i:"
  curl -X POST http://localhost:5000/api/users/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@example.com","password":"wrongpassword"}'
  echo "\n"
done
```

**Résultat attendu:**
```json
{
  "success": false,
  "message": "Too many authentication attempts, please try again later.",
  "retryAfter": 1708254600
}
```

### 3. Test du Strict Limiter (30 requêtes POST/PUT/DELETE / 15 min)

```bash
# Faire plusieurs requêtes POST
for i in {1..35}; do 
  echo "Tentative $i:"
  curl -X POST http://localhost:5000/api/users \
    -H "Content-Type: application/json" \
    -d '{"email":"test'$i'@example.com","password":"password123"}'
  echo "\n"
done
```

**Résultat attendu:**
- Les 30 premières requêtes sont traitées
- À la 31e requête: `HTTP/1.1 429 Too Many Requests`

### 4. Test du Upload Limiter (10 uploads / 1 heure)

```bash
# Tenter 11 uploads - le 11e sera rejeté
for i in {1..11}; do 
  echo "Upload $i:"
  curl -X POST http://localhost:5000/api/upload-icon \
    -F "icon=@path/to/test.png"
  echo "\n"
done
```

**Résultat attendu:**
- Les 10 premiers uploads réussissent
- Le 11e upload reçoit: `HTTP/1.1 429 Too Many Requests`

## Vérifier les Headers de Rate Limiting

```bash
# Effectuer une requête et consulter les headers de rate limiting
curl -i http://localhost:5000/api/communities/subcategories
```

**Headers de réponse:**
```
RateLimit-Limit: 100
RateLimit-Remaining: 95
RateLimit-Reset: 1708254600
```

## Tester avec Postman/Insomnia

### Configuration de collection pour tester automatiquement:

1. Ouvrir Postman/Insomnia
2. Créer une collection "Rate Limiting Tests"
3. Ajouter des requêtes pour:
   - GET /api/communities/subcategories (test global)
   - POST /api/users/login (test auth)
   - POST /api/users (test signup)
   - POST /api/upload-icon (test upload)

4. Code de test (Tests onglet):
```javascript
pm.test("Status code check", function () {
    pm.expect(pm.response.code).to.be.oneOf([200, 429]);
});

pm.test("Rate limit headers present", function () {
    pm.expect(pm.response.headers.get("RateLimit-Limit")).to.exist;
});
```

## Résolution des Problèmes

### Le rate limiting n'est pas activé?
1. Vérifiez que le middleware `globalLimiter` est appliqué dans `server.js`
2. Vérifiez que `express-rate-limit` est installé: `npm list express-rate-limit`
3. Redémarrez le serveur: `npm run dev`

### Les limites sont trop restrictives?
Modifier les valeurs dans `middlewares/rateLimiter.js`:
- Augmenter `max` pour plus de requêtes
- Augmenter `windowMs` pour une fenêtre plus longue

### Les erreurs 429 ne s'affichent pas?
Vérifiez que vous envoyez les requêtes from the same IP address (pas de proxy)

## Monitoring des Limites Atteintes

Pour surveiller quand les limites sont atteintes, vous pouvez activer le logging:

```javascript
// Dans rateLimiter.js
handler: (req, res) => {
  console.log(`[RATE LIMITED] IP: ${req.ip}, Path: ${req.path}`);
  res.status(429).json({...});
}
```

## Prochaines Étapes

- Implémenter Redis pour le rate limiting distribué
- Ajouter un dashboard pour monitoring les hit rates
- Configurer des alertes pour les patterns d'abus
- Implémenter le user-based rate limiting après authentification
