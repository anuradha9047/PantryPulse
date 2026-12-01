const { pantrySchema, shoplistSchema } = require('./schema.js');
const ExpressError = require('./utils/ExpressError.js');
const Pantry = require('./models/pantry.js');

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash('error', 'You must be Sign in first!');
    return res.redirect('/login');
  }
  next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.validatePantry = (req, res, next) => {
  const { error } = pantrySchema.validate(req.body);

  if (error) {
    console.log('Validation Error:', error);
    const errMsg = error.details.map((el) => el.message).join(',');
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.validateShoplist = (req, res, next) => {
  const { error } = shoplistSchema.validate(req.body);

  if (error) {
    console.log('Validation Error:', error);
    const errMsg = error.details.map((el) => el.message).join(',');
    throw new ExpressError(400, errMsg);
  }
  next();
};

module.exports.expiryNotifications = async (req, res, next) => {
  try {
    res.locals.expiryNotifications = [];

    if (req.isAuthenticated()) {
      const pantries = await Pantry.find({ user: req.user._id });

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      for (let pantry of pantries) {
        const expiryDate = new Date(pantry.expiryDate);
        expiryDate.setHours(0, 0, 0, 0);

        const daysLeft = Math.round((expiryDate - today) / (1000 * 60 * 60 * 24));

        if (daysLeft <= 3) {
          let message;

          if (daysLeft < 0) {
            message = `${pantry.foodName} has expired!`;
          } else if (daysLeft === 0) {
            message = `${pantry.foodName} expires today!`;
          } else if (daysLeft === 1) {
            message = `${pantry.foodName} expires tomorrow!`;
          } else if (daysLeft <= 3) {
            message = `${pantry.foodName} expires in ${daysLeft} days!`;
          }

          res.locals.expiryNotifications.push({
            id: pantry._id,
            foodName: pantry.foodName,
            daysLeft,
            message,
          });
        }
      }

      res.locals.expiryNotifications.sort((a, b) => a.daysLeft - b.daysLeft);
    }

    next();
  } catch (err) {
    next(err);
  }
};
