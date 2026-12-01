const express = require('express');
const router = express.Router();
const Pantry = require('../models/pantry.js');
const ShopList = require('../models/shoppingList.js');
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');

const { isLoggedIn, validatePantry } = require('../middleware.js');
const suggestionController = require('../controllers/foodsuggestions.js');

router.get('/', isLoggedIn, suggestionController.foodSuggestion);

router.get('/data', isLoggedIn, wrapAsync(suggestionController.availableFood));

router.post('/chat', isLoggedIn, wrapAsync(suggestionController.searchRecipe));

router.get('/health', isLoggedIn, wrapAsync(suggestionController.healthRecipe));

router.get('/recipe/:id', isLoggedIn, wrapAsync(suggestionController.viewRecipe));
module.exports = router;
