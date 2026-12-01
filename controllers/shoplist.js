const ShopList = require('../models/shoppingList.js');

module.exports.showShoplist = async (req, res) => {
  const shoppingList = await ShopList.find({ user: req.user._id });
  console.log(shoppingList);
  res.render('./shopList/show.ejs', { shoppingList });
};

module.exports.renderNewForm = (req, res) => {
  res.render('./shopList/new.ejs');
};

module.exports.addListItem = async (req, res) => {
  const newShoplist = new ShopList(req.body.shoplist);
  newShoplist.user = req.user._id;
  await newShoplist.save();
  res.redirect('/pantry/shoplist');
};

module.exports.destroyListItem = async (req, res) => {
  const { id } = req.params;
  const deletedItem = await ShopList.findByIdAndDelete(id);
  console.log(deletedItem);
  res.redirect('/pantry/shoplist');
};
