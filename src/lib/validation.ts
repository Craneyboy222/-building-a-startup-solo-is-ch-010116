import Joi from 'joi';

const schemas = {
  Users: Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    passwordHash: Joi.string().required(),
    profileSettings: Joi.string().optional(),
  }),
  Videos: Joi.object({
    userId: Joi.number().integer().required(),
    title: Joi.string().required(),
    url: Joi.string().required(),
    createdAt: Joi.date().optional(),
  }),
  // Add more schemas for other tables
};

export function validate(data: any, table: string) {
  return schemas[table].validate(data);
}