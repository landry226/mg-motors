# 🏎️ MG Motors - Application Mobile VIP

Une application mobile exclusive pour la vente de véhicules MG premium, réservée aux clients de haut standing.

## ✨ Caractéristiques Principales

- **🔐 Authentification VIP**: Accès exclusif avec email et mot de passe
- **🚗 Catalogue Premium**: 6 modèles MG haut de gamme avec détails complets
- **📞 Système de Contact Direct**: WhatsApp, Appel, Email intégrés
- **📱 Cross-Platform**: Android et iOS avec Capacitor
- **🎨 Design Luxueux**: Interface moderne et premium
- **📲 Installation via QR Code**: Distribution facile et sécurisée

## 🛠️ Technologies

- **Frontend**: React 19 + Vite
- **Mobile**: Capacitor (Hybrid Mobile)
- **Styling**: CSS3 moderne avec animations
- **Build**: Vite + Gradle (Android)

## 📦 Structure du Projet

```
MG-Motors/
├── src/
│   ├── components/
│   │   ├── LoginPage.jsx       # Authentification
│   │   ├── LoginPage.css       # Styles login
│   │   ├── CarCatalog.jsx      # Catalogue véhicules
│   │   └── CarCatalog.css      # Styles catalogue
│   ├── App.jsx                 # Component principal
│   ├── App.css                 # Styles globaux
│   └── main.jsx                # Point d'entrée
├── android/                    # Projet Android natif
├── ios/                        # Projet iOS natif
├── public/                     # Assets statiques
├── dist/                       # Build de production
├── DEPLOYMENT_GUIDE.md         # Guide déploiement complet
├── QR_CODE_INSTALLATION.md     # Guide installation QR code
└── capacitor.config.json       # Configuration Capacitor
```

## 🚀 Démarrage Rapide

### Installation des dépendances
```bash
npm install
```

### Développement Web
```bash
npm run dev
```
Ouvrir http://localhost:5173

### Build de Production
```bash
npm run build
```

## 📱 Déploiement Mobile

### Android

```bash
# Construire l'app
npm run build:apk

# Ouvrir Android Studio
npx cap open android
```

Générer l'APK:
- Build → Generate Signed Bundle/APK
- Suivre les instructions
- L'APK sera dans: `android/app/build/outputs/apk/release/`

### iOS (macOS only)

```bash
npm run mobile:ios
```

Générer l'IPA dans Xcode:
- Product → Archive → Distribute App

## 🎯 Fonctionnalités Détaillées

### 🔐 Page de Connexion
- Email + Mot de passe
- Validation simple (production: ajouter backend)
- Design élégant avec couleurs MG
- Support mobile complet

### 🏎️ Catalogue de Voitures
- 6 modèles premium affichés
- Grille responsive (1-3 colonnes selon écran)
- Modal détaillée pour chaque véhicule
- Caractéristiques complètes listées

### 📞 Contacts VIP
- **WhatsApp**: +226 71 870 172
- **Téléphone**: +226 64 549 499
- **Email**: landrytapsoba7187@gmail.com
- Liens directs actifs dans l'app

## 📲 Installation via QR Code

### Processus Simple:
1. Générer l'APK
2. Héberger sur Google Drive/Dropbox
3. Créer QR code du lien
4. Envoyer aux clients VIP
5. Scanner et installer

**Voir `QR_CODE_INSTALLATION.md` pour détails complets**

## 🔒 Sécurité

### Recommandations de Production:
1. **Backend Authentification**: Connecter à un serveur API
2. **JWT Tokens**: Implémenter tokens de session
3. **HTTPS**: Certificats SSL obligatoires
4. **Chiffrement**: Données sensibles chiffrées
5. **Logging**: Analytics et monitoring

## 📊 Commandes Disponibles

```bash
# Développement
npm run dev              # Démarrer serveur dev avec HMR
npm run preview         # Prévisualiser la version build
npm run lint            # Vérifier le code

# Production
npm run build           # Builder les assets web
npm run build:mobile    # Builder + Synchroniser Capacitor
npm run build:apk       # Préparer pour APK Android

# Mobile
npm run mobile:android  # Ouvrir Android Studio
npm run mobile:ios      # Ouvrir Xcode (macOS only)
```

## 🌟 Modèles MG Disponibles

1. **MG RX8** - $45,000 - Luxe suprême
2. **MG MG7** - $38,000 - Élégance sport
3. **MG HS** - $42,000 - SUV haut de gamme
4. **MG ZS EV** - $35,000 - Électrique premium
5. **MG 5** - $28,000 - Berline sport VIP
6. **MG GT** - $48,000 - Coupé d'exception

## 🎨 Design & Branding

- **Couleurs Principales**: 
  - Noir: #1a1a2e
  - Gris: #16213e
  - Rouge MG: #c8102e
  - Blanc: #ffffff

- **Typographie**: Segoe UI, Tahoma, Geneva
- **Responsive**: Mobile First Design

## 📈 Prochaines Étapes

1. **Phase 2**: 
   - [ ] Intégration backend (Node.js/Firebase)
   - [ ] Base de données clients
   - [ ] Système de réservation
   - [ ] Paiement en ligne (Stripe/PayPal)

2. **Phase 3**:
   - [ ] Push Notifications
   - [ ] Photos haute résolution
   - [ ] Configurateur de voiture
   - [ ] Essai routier en ligne

3. **Phase 4**:
   - [ ] Publication Play Store
   - [ ] Publication App Store
   - [ ] Analytics avancés
   - [ ] Support multilingue

## 📞 Support & Contact

**Pour l'application MG Motors:**
- 📧 Email: landrytapsoba7187@gmail.com
- 📞 Téléphone: +226 64 549 499
- 💬 WhatsApp: +226 71 870 172

## 📄 Documentation

- [Guide Déploiement Complet](./DEPLOYMENT_GUIDE.md)
- [Installation via QR Code](./QR_CODE_INSTALLATION.md)
- [Capacitor Documentation](https://capacitorjs.com/)
- [React Documentation](https://react.dev/)

## 🏁 Statut du Projet

✅ **En Ligne et Prête au Déploiement**

L'application MG Motors est complètement configurée et prête à être distribuée à vos clients VIP!

---

**Créée avec ❤️ pour MG Motors - Accès Exclusif VIP**
