const Joi = require("joi");

exports.validateResumeInput = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().required(),
    personalInfo: Joi.object({
      name: Joi.string().required(),
      email: Joi.string().email().required(),
      phone: Joi.string().pattern(/^[0-9]{10}$/),
    }).required(),
    education: Joi.array().items(
      Joi.object({
        institution: Joi.string().required(),
        degree: Joi.string().required(),
        startDate: Joi.date().required(),
      })
    ),
    // Add validation for other sections
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  next();
};
