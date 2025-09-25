import * as Joi from 'joi';

export const configurationValidationSchema = Joi.object({
  ORIGIN: Joi.string().required(),
  PORT: Joi.number().optional(),

  DATABASE_URL: Joi.string().optional(),

  GCP_PROJECT: Joi.string().optional(),

  GOOGLE_OAUTH_CLIENT_ID: Joi.string().required(),
  GOOGLE_OAUTH_CLIENT_SECRET: Joi.string().required(),
});
