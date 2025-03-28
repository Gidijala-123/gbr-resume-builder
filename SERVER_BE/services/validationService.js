// server/services/validationService.js
const Joi = require("joi");

exports.validateResumeInput = (data) => {
  const schema = Joi.object({
    personalInfo: Joi.object({
      name: Joi.string().required(),
      email: Joi.string().email().required(),
    }).required(),
    education: Joi.array().items(
      Joi.object({
        institution: Joi.string().required(),
        degree: Joi.string().required(),
      })
    ),
    // Add other field validations
  });

  return schema.validate(data);
};
