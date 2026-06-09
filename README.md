# Mini Application React Native - Recipes App

Cette mini application React Native consomme l'API gratuite **TheMealDB**.

## Fonctionnalités

- Plusieurs écrans avec navigation
- Liste des catégories de repas
- Filtrage des plats par catégorie
- Recherche d'un plat par nom
- Consultation des détails d'une recette
- Affichage des ingrédients, mesures et instructions
- Interface simple, propre et moderne

## APIs utilisées

- Liste des catégories : `https://www.themealdb.com/api/json/v1/1/categories.php`
- Filtrage par catégorie : `https://www.themealdb.com/api/json/v1/1/filter.php?c=Beef`
- Recherche par nom : `https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata`

## Installation

```bash
npm install
```

## Lancement

```bash
npx expo start
```

Puis utiliser :

- Expo Go sur téléphone avec le QR code
- Android Emulator
- Navigateur web avec l'option `w`

## Structure du projet

```txt
mini-application-recipes-react-native/
├── App.js
├── package.json
├── app.json
├── babel.config.js
├── README.md
└── src/
    ├── api/
    │   └── mealApi.js
    ├── components/
    │   ├── CategoryCard.js
    │   └── MealCard.js
    ├── screens/
    │   ├── HomeScreen.js
    │   ├── DetailsScreen.js
    │   └── SearchScreen.js
    └── styles/
        └── colors.js
```

## Démonstration vidéo conseillée

La vidéo peut durer entre 30 et 60 secondes. Elle doit montrer :

1. Le lancement de l'application
2. L'affichage des catégories
3. Le changement de catégorie
4. L'ouverture d'un plat
5. L'affichage des ingrédients et instructions
6. La recherche d'un plat par nom

## Dépôt GitHub

Après test, envoyer le projet sur GitHub :

```bash
git init
git add .
git commit -m "Initial commit - React Native recipe app"
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/mini-application-recipes-react-native.git
git push -u origin main
```
