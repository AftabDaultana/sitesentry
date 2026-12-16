import crypto from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;

function parseEncryptionKey(rawKey: string | undefined) {
  if (!rawKey) {
    throw new Error('SMTP Encyption Key is not configured.');
  }

  const trimmed = rawKey.trim();

  if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
    return Buffer.from(trimmed, 'hex');
  }

  const decoded = Buffer.from(trimmed, 'base64');
  if (decoded.length === 32) {
    return decoded;
  }

  throw new Error(
    'SMTP Encyption Key must resolve to a 32-byte key (64-char hex or base64)',
  );
}

export function encryptSmtpSecret(plainText: string, rawKey?: string): string {
  const key = parseEncryptionKey(rawKey ?? process.env.SMTP_ENCRYPTION_KEY);
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

  const encrypted = Buffer.concat([
    cipher.update(plainText, 'utf8'),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return `${iv.toString('base64')}:${authTag.toString('base64')}:${encrypted.toString('base64')}`;
}

export function decryptSmtpSecret(payload: string, rawKey?: string) {
  const key = parseEncryptionKey(rawKey ?? process.env.SMTP_ENCRYPTION_KEY);
  const parts = payload.split(':');
  if (parts.length !== 3) {
    throw new Error('Invalid encrypted SMTP secret payload');
  }

  const [ivB64, tagB64, dataB64] = parts;
  const iv = Buffer.from(ivB64, 'base64');
  const authTag = Buffer.from(tagB64, 'base64');
  const encrypted = Buffer.from(dataB64, 'base64');

  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]);

  return decrypted.toString('utf8');
}
