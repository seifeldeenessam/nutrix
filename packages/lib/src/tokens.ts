import jwt from 'jsonwebtoken';
import z from 'zod';
import { validateSchema } from './utils';

export function generateToken(payload: string | object, options?: jwt.SignOptions): string {
	const secret = process.env['JWT_SECRET'];

	if (!secret) {
		throw new Error('JWT_SECRET is not defined');
	}

	return jwt.sign({ payload }, secret, options);
}

export function verifyToken(token: string): jwt.JwtPayload | null {
	const secret = process.env['JWT_SECRET'];

	if (!secret) {
		throw new Error('JWT_SECRET is not defined');
	}

	try {
		validateSchema(z.jwt(), token);

		const result = jwt.verify(token, secret);
		return result as jwt.JwtPayload;
	} catch {
		return null;
	}
}
