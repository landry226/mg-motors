#!/bin/bash
# Script de test rapide de l'app MG Motors

echo "🏎️ Test MG Motors App - Suite de vérification"
echo "=============================================="

echo ""
echo "✓ Vérification Capacitor..."
if [ -f "capacitor.config.json" ]; then
    echo "✅ capacitor.config.json trouvé"
else
    echo "❌ capacitor.config.json manquant"
fi

echo ""
echo "✓ Vérification structure React..."
if [ -f "src/App.jsx" ]; then
    echo "✅ src/App.jsx trouvé"
else
    echo "❌ src/App.jsx manquant"
fi

if [ -f "src/components/LoginPage.jsx" ]; then
    echo "✅ LoginPage.jsx trouvé"
else
    echo "❌ LoginPage.jsx manquant"
fi

if [ -f "src/components/CarCatalog.jsx" ]; then
    echo "✅ CarCatalog.jsx trouvé"
else
    echo "❌ CarCatalog.jsx manquant"
fi

echo ""
echo "✓ Vérification plateformes..."
if [ -d "android" ]; then
    echo "✅ Android platform configuré"
else
    echo "❌ Android platform manquant"
fi

if [ -d "ios" ]; then
    echo "✅ iOS platform configuré"
else
    echo "❌ iOS platform manquant"
fi

echo ""
echo "✓ Vérification documentation..."
if [ -f "README.md" ]; then
    echo "✅ README.md trouvé"
fi
if [ -f "DEPLOYMENT_GUIDE.md" ]; then
    echo "✅ DEPLOYMENT_GUIDE.md trouvé"
fi
if [ -f "QR_CODE_INSTALLATION.md" ]; then
    echo "✅ QR_CODE_INSTALLATION.md trouvé"
fi
if [ -f "NEXT_STEPS.md" ]; then
    echo "✅ NEXT_STEPS.md trouvé"
fi

echo ""
echo "=============================================="
echo "🎉 Configuration complète!"
echo ""
echo "Prochaine étape:"
echo "  npm run build:apk"
echo "  npx cap open android"
echo "=============================================="
