export const Constants = {
  API_VERSION: 'v1',
  LOOM_API_URL: 'https://api.loom.com',
  MOTION_API_URL: 'https://api.usemotion.com',
  MICROSO_API_URL: 'https://api.micro.so',
  CRON_API_URL: 'https://api.cron.com',
  OPENAI_API_URL: 'https://api.openai.com',
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key',
  TOKEN_EXPIRY: '1h',
  AWS_S3_BUCKET: process.env.AWS_S3_BUCKET || 'your-bucket-name'
};