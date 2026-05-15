import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 16;
const TAG_LENGTH = 16;
const SALT_LENGTH = 16;

export function encrypt(data: object, secret: string): string {
	const salt = crypto.randomBytes(SALT_LENGTH);
	const key = crypto.scryptSync(secret, salt, 32, { N: 16384, r: 8, p: 1 });

	const iv = crypto.randomBytes(IV_LENGTH);
	const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
	const json = JSON.stringify(data);

	let encrypted = cipher.update(json, 'utf8', 'hex');
	encrypted += cipher.final('hex');

	const tag = cipher.getAuthTag();

	return salt.toString('hex') + iv.toString('hex') + tag.toString('hex') + encrypted;
}

export function decrypt<T = object>(encryptedString: string, secret: string): T {
	let offset = 0;

	const salt = Buffer.from(encryptedString.slice(offset, (offset += SALT_LENGTH * 2)), 'hex');
	const iv = Buffer.from(encryptedString.slice(offset, (offset += IV_LENGTH * 2)), 'hex');
	const tag = Buffer.from(encryptedString.slice(offset, (offset += TAG_LENGTH * 2)), 'hex');
	const encrypted = encryptedString.slice(offset);

	const key = crypto.scryptSync(secret, salt, 32, { N: 16384, r: 8, p: 1 });
	const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
	decipher.setAuthTag(tag);

	let decrypted = decipher.update(encrypted, 'hex', 'utf8');
	decrypted += decipher.final('utf8');

	return JSON.parse(decrypted) as T;
}
