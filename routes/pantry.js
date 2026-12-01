const express = require('express');
const router = express.Router();

const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const axios = require('axios');
const { isLoggedIn, validatePantry } = require('../middleware.js');
const pantryController = require('../controllers/pantry.js');

router
  .route('/')
  .get(wrapAsync(pantryController.index))
  .post(validatePantry, wrapAsync(pantryController.createPantry));

//dashboard
router.get('/dashboard', isLoggedIn, wrapAsync(pantryController.dashboard));

//all pantries
router.get('/mypantry', isLoggedIn, wrapAsync(pantryController.mypantry));

//new
router.get('/new', isLoggedIn, pantryController.renderNewForm);

//search
router.get('/search', isLoggedIn, wrapAsync(pantryController.search));

//filter
router.get('/filter', isLoggedIn, wrapAsync(pantryController.filter));

//show route
//update route
router
  .route('/:id')
  .get(isLoggedIn, wrapAsync(pantryController.showpantry))
  .put(validatePantry, wrapAsync(pantryController.updatePantry))
  .delete(isLoggedIn, wrapAsync(pantryController.destroyPantry));

//edit Route
router.get('/:id/edit', isLoggedIn, wrapAsync(pantryController.editPantry));

module.exports = router;
