#!/bin/bash
# Script de vérification rapide du système de suivi de progression
# Usage: bash verify-progress.sh

echo "======================================"
echo "Vérification du Système de Progression"
echo "======================================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check file existence
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
    else
        echo -e "${RED}✗${NC} $1 NOT FOUND"
    fi
}

# Function to check directory existence
check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
    else
        echo -e "${RED}✗${NC} $1 NOT FOUND"
    fi
}

echo "1. Vérification des fichiers créés..."
echo ""

echo "   Modèles:"
check_file "backend/models/ProgressModel.js"

echo ""
echo "   Contrôleurs:"
check_file "backend/controllers/progressController.js"

echo ""
echo "   Routes:"
check_file "backend/routes/progressRoutes.js"

echo ""
echo "   Middlewares:"
check_file "backend/middlewares/progressValidators.js"
check_file "backend/middlewares/progressTracking.js"

echo ""
echo "   Documentation:"
check_file "backend/PROGRESS_TRACKING.md"
check_file "backend/PROGRESS_EXAMPLES.md"
check_file "backend/PROGRESS_IMPLEMENTATION.md"
check_file "backend/PROGRESS_README.md"

echo ""
echo "2. Vérification des modifications..."
echo ""

# Vérifier que progressRoutes est importé dans server.js
if grep -q "import progressRoutes from" backend/api/server.js; then
    echo -e "${GREEN}✓${NC} progressRoutes importé dans server.js"
else
    echo -e "${RED}✗${NC} progressRoutes NOT imported in server.js"
fi

# Vérifier que progressRoutes est utilisé dans server.js
if grep -q "app.use('/api/progress'" backend/api/server.js; then
    echo -e "${GREEN}✓${NC} /api/progress route configurée dans server.js"
else
    echo -e "${RED}✗${NC} /api/progress route NOT configured in server.js"
fi

# Vérifier que authLimiter est importé dans userRoutes
if grep -q "import.*authLimiter.*from.*rateLimiter" backend/routes/userRoutes.js; then
    echo -e "${GREEN}✓${NC} authLimiter importé dans userRoutes.js"
else
    echo -e "${RED}✗${NC} authLimiter NOT imported in userRoutes.js"
fi

echo ""
echo "3. Vérification des imports des dépendances..."
echo ""

# Vérifier mongoose
if grep -q "import mongoose" backend/controllers/progressController.js; then
    echo -e "${GREEN}✓${NC} mongoose importé dans progressController.js"
else
    echo -e "${RED}✗${NC} mongoose NOT imported in progressController.js"
fi

echo ""
echo "4. Vérification du package.json..."
echo ""

# Vérifier express-rate-limit
if grep -q "express-rate-limit" backend/package.json; then
    echo -e "${GREEN}✓${NC} express-rate-limit présent dans package.json"
else
    echo -e "${RED}✗${NC} express-rate-limit NOT in package.json"
fi

# Vérifier express-validator
if grep -q "express-validator" backend/package.json; then
    echo -e "${GREEN}✓${NC} express-validator présent dans package.json"
else
    echo -e "${RED}✗${NC} express-validator NOT in package.json"
fi

echo ""
echo "5. Vérification des collectios MongoDB et indices..."
echo ""
echo -e "${YELLOW}ℹ${NC} Assurez-vous que MongoDB est en cours d'exécution"
echo "   Commande pour vérifier les indices:"
echo "   ${YELLOW}mongo${NC}"
echo "   ${YELLOW}> use elearning${NC}"
echo "   ${YELLOW}> db.progresses.getIndexes()${NC}"

echo ""
echo "======================================"
echo "Vérification Complétée"
echo "======================================"
echo ""
echo "Pour démarrer le serveur:"
echo -e "${YELLOW}npm run dev${NC}"
echo ""
echo "Pour tester les endpoints:"
echo -e "${YELLOW}curl -X GET http://localhost:5000/api/progress/user/ID \\${NC}"
echo -e "${YELLOW}  -H \"Authorization: Bearer TOKEN\"${NC}"
echo ""
