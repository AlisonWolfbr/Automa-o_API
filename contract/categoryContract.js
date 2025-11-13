const Joi = require('joi');

exports.categorySchema = {
  id: Joi.number().required(),
  name: Joi.string().required(),
  createdAt: Joi.string(),
  updatedAt: Joi.string()
};
