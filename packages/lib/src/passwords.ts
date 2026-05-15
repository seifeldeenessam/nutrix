import bcrypt from 'bcryptjs';

const saltRounds = 10;

export async function encrypt(payload: string): Promise<string> {
	return await bcrypt.hash(payload, saltRounds);
}

export async function compare(payload: string, encrypted: string): Promise<boolean> {
	return await bcrypt.compare(payload, encrypted);
}
