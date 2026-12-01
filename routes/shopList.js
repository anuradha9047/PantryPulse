const express = require('express');
const router = express.Router();
const ShopList = require('../models/shoppingList.js');
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { isLoggedIn, validateShoplist } = require('../middleware.js');
const shoplistController = require('../controllers/shoplist.js');

router
  .route('/')
  .get(isLoggedIn, wrapAsync(shoplistController.showShoplist))
  .post(isLoggedIn, validateShoplist, wrapAsync(shoplistController.addListItem));

router.get('/new', isLoggedIn, shoplistController.renderNewForm);
router.delete('/:id', isLoggedIn, wrapAsync(shoplistController.destroyListItem));

module.exports = router;
