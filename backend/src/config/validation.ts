import * as Joi from 'joi';

export const configurationValidationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production').required(),

  ORIGIN: Joi.string().required(),
  PORT: Joi.number().required(),

  CLIENT_ORIGIN: Joi.string().required(),

  ALLOWED_ORIGINS: Joi.string().required(),

  DATABASE_URL: Joi.string().required(),

  GCP_PROJECT: Joi.string().required(),

  GOOGLE_OAUTH_CLIENT_ID: Joi.string().required(),
  GOOGLE_OAUTH_CLIENT_SECRET: Joi.string().required(),
});
