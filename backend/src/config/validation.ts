import * as Joi from 'joi';

export const configurationValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production')
    .default('production'),

  ORIGIN: Joi.string().required(),
  PORT: Joi.number().optional(),

  CLIENT_ORIGIN: Joi.string().required(),

  ALLOWED_ORIGINS: Joi.string().required(),

  DATABASE_URL: Joi.string().optional(),

  GCP_PROJECT: Joi.string().optional(),

  GOOGLE_OAUTH_CLIENT_ID: Joi.string().required(),
  GOOGLE_OAUTH_CLIENT_SECRET: Joi.string().required(),

  USE_FIRESTORE: Joi.string().default('false'),
});
