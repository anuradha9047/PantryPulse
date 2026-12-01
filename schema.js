const Joi = require('joi');

module.exports.pantrySchema = Joi.object({
  pantry: Joi.object({
    foodName: Joi.string().required(),
    foodType: Joi.string().required(),
    brandName: Joi.string().allow('', null),
    quantity: Joi.number().required().min(0),
    unit: Joi.string().required(),
    entryDate: Joi.date().required().min('2026-01-01').max('now'),
    purchaseDate: Joi.date().required().min('2026-01-01').max('now'),
    expiryDate: Joi.date().required().min('now'),
    status: Joi.string().allow(''),
  }).required(),
});

module.exports.shoplistSchema = Joi.object({
  shoplist: Joi.object({
    item: Joi.string().required(),
    quantity: Joi.string(),
  }).required(),
});
