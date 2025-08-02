export const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
export const ENCRYPTION_SECRET = process.env.ENCRYPTION_SECRET || 'default_encryption_secret';

export const SECURITY_CONFIG = {
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  passwordSaltRounds: 10
};