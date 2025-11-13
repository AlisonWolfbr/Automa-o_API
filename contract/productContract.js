const Joi = require('joi');

exports.productSchema = {
  id: Joi.number().required(),
  name: Joi.string().required(),
  price: Joi.number().required(),
  categoryId: Joi.number().required(),
  createdAt: Joi.string(),
  updatedAt: Joi.string()
};
