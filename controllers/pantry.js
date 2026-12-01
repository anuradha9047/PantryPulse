const Pantry = require('../models/pantry.js');
const ShopList = require('../models/shoppingList.js');
const axios = require('axios');

module.exports.index = async (req, res) => {
  if (req.user && req.user._id) {
    let redirectUrl = res.locals.redirectUrl || '/pantry/dashboard';
    console.log(req.user._id);
    return res.redirect(redirectUrl);
  }
  res.render('./Home/index.ejs');
};

module.exports.dashboard = async (req, res) => {
  let allPantries = await Pantry.find({ user: req.user._id }).populate('user');

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let shopList = await ShopList.find({ user: req.user._id }).populate('user');
  let shopCount = 0;
  shopList.map((item) => {
    shopCount++;
  });
  let pantryCount = {
    total: 0,
    expired: 0,
    expiringSoon: 0,
  };

  const expiryNotifications = [];
  allPantries = allPantries.map((pantry) => {
    pantryCount.total++;
    const expiry = new Date(pantry.expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const diffTime = expiry - today;
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    let message;
    if (daysLeft < 0) {
      pantryCount.expired++;
      shopCount++;
      message = `${pantry.foodName} has expired!`;
      expiryNotifications.push({
        foodName: pantry.foodName,
        daysLeft,
        message,
      });
    } else if (daysLeft == 0) {
      message = `${pantry.foodName} expires today!`;
      expiryNotifications.push({
        foodName: pantry.foodName,
        daysLeft,
        message,
      });
    } else if (daysLeft == 1) {
      pantryCount.expiringSoon++;
      message = `${pantry.foodName} expires tomorrow!`;
      expiryNotifications.push({
        foodName: pantry.foodName,
        daysLeft,
        message,
      });
    } else if (daysLeft <= 3) {
      pantryCount.expiringSoon++;
      message = `${pantry.foodName} expires in ${daysLeft} days!`;
      expiryNotifications.push({
        foodName: pantry.foodName,
        daysLeft,
        message,
      });
    }

    return {
      ...pantry.toObject(),
      daysLeft,
    };
  });

  res.render('./Home/dashboard1.ejs', {
    allPantries,
    pantryCount,
    shopCount,
    expiryNotifications,
    soundEnabled: req.user.soundNotifications,
  });
};

module.exports.mypantry = async (req, res) => {
  let allPantries = await Pantry.find({ user: req.user._id }).populate('user');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  allPantries = allPantries.map((pantry) => {
    const expiry = new Date(pantry.expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const diffTime = expiry - today;
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let expiryStatus;
    if (daysLeft < 0) {
      expiryStatus = 'Expired';
    } else if (daysLeft === 0) {
      expiryStatus = 'Expires Today';
    } else if (daysLeft === 1) {
      expiryStatus = 'Expiring Tomorrow';
    }
    return {
      ...pantry.toObject(),
      daysLeft,
      expiryStatus,
    };
  });

  res.render('./pantries/pantry.ejs', { allPantries });
};

//new Route
module.exports.renderNewForm = (req, res) => {
  res.render('./pantries/new.ejs');
};

//search
module.exports.search = async (req, res) => {
  let { search } = req.query;
  console.log(req.query);
  console.log(search);

  let allPantries = await Pantry.find({
    $and: [
      { user: req.user._id },
      {
        $or: [
          { foodName: { $regex: search, $options: 'i' } },
          { foodType: { $regex: search, $options: 'i' } },
        ],
      },
    ],
  });
  if (allPantries.length === 0) {
    req.flash('error', 'No items are related to your filter!');
    return res.redirect('/pantry/mypantry');
  }
  res.render('./pantries/pantry.ejs', { allPantries });
};

module.exports.filter = async (req, res) => {
  let { category } = req.query;
  let allPantries = await Pantry.find({
    $and: [{ user: req.user._id }, { foodType: { $regex: category, $options: 'i' } }],
  });
  if (allPantries.length === 0) {
    req.flash('error', 'No items found for your search!');
    return res.redirect('/pantry/mypantry');
  }
  res.render('./pantries/pantry.ejs', { allPantries });
};

module.exports.showpantry = async (req, res) => {
  let { id } = req.params;
  const pantry = await Pantry.findById(id).populate('user');
  if (!pantry) {
    req.flash('error', 'This pantry item does not exist now!');
    return res.redirect('/pantry/mypantry');
  }
  const food = {};
  try {
    const foodName = pantry.foodName;
    const response = await axios.get('https://api.nal.usda.gov/fdc/v1/foods/search', {
      params: {
        query: foodName,
        api_key: process.env.FOOD_API,
        pageSize: 10,
      },
    });

    console.log('API Status:', response.status);

    const foods = response.data.foods;

    const matchedFood = foods.find(
      (foodItem) => foodItem.description.toLowerCase() === foodName.toLowerCase(),
    );

    if (matchedFood) {
      food.nutrients = matchedFood.foodNutrients.map((nutrient) => ({
        name: nutrient.nutrientName,
        value: nutrient.value,
        unit: nutrient.unitName,
      }));
      console.log('Food:', matchedFood.description);
    }
  } catch (error) {
    console.log('Status:', error.response?.status);
    console.log('USDA Error:', error.response?.data || error.message);

    return res.status(error.response?.status || 500).json({
      message: 'Unable to fetch food information',
    });
  }
  res.render('./pantries/show.ejs', { pantry, food });
};

module.exports.createPantry = async (req, res) => {
  const newPantry = new Pantry(req.body.pantry);
  newPantry.user = req.user._id;
  await newPantry.save();
  req.flash('success', 'Successfully added a new pantry item!');
  res.redirect('/pantry/mypantry');
};

module.exports.editPantry = async (req, res) => {
  let { id } = req.params;
  const pantry = await Pantry.findById(id);
  if (!pantry) {
    req.flash('error', 'This pantry item does not exist now!');
    return res.redirect('/pantry/mypantry');
  }
  res.render('./pantries/edit.ejs', { pantry });
};

module.exports.updatePantry = async (req, res) => {
  if (!req.body.pantry) {
    throw new ExpressError(400, 'Invalid Pantry Data');
  }
  let { id } = req.params;
  await Pantry.findByIdAndUpdate(id, { ...req.body.pantry });
  req.flash('success', 'Item details updated!');
  res.redirect('/pantry/:id');
};

module.exports.destroyPantry = async (req, res) => {
  let { id } = req.params;
  const deletedPantry = await Pantry.findByIdAndDelete(id);
  console.log(deletedPantry);
  req.flash('success', 'Item removed!');
  res.redirect('/pantry/mypantry');
};
