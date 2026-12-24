import { argon2, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const deriveKey = promisify(argon2);

// Рекомендация OWASP для Argon2id: 19 МиБ памяти, 2 прохода, 1 поток
const PARAMETERS = { memory: 19_456, passes: 2, parallelism: 1, tagLength: 32 };

function derive(password: string, salt: Buffer): Promise<Buffer> {
  return deriveKey('argon2id', {
    ...PARAMETERS,
    message: password.normalize('NFKC'),
    nonce: salt,
  }) as Promise<Buffer>;
}

/** Хеш хранится вместе с солью: argon2id$соль$ключ */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return ['argon2id', salt.toString('base64url'), key.toString('base64url')].join('$');
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algorithm, salt, key] = stored.split('$');
  if (algorithm !== 'argon2id' || !salt || !key) return false;

  const expected = Buffer.from(key, 'base64url');
  const actual = await derive(password, Buffer.from(salt, 'base64url'));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

// Без похожих знаков: 0 и o, 1, l и i
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

/** Временный пароль вида abcd-efgh-jkmn, его удобно продиктовать */
export function generatePassword(): string {
  const createGroup = () =>
    Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
  return Array.from({ length: 3 }, createGroup).join('-');
}
