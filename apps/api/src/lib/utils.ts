import jwt from 'jsonwebtoken';

export function generateToken(data: string | object, options?: jwt.SignOptions): string {
	const secret = process.env['JWT_SECRET'];

	if (!secret) {
		throw new Error('JWT_SECRET is not defined');
	}

	return jwt.sign({ data }, secret, options);
}

export function verifyToken<T extends jwt.JwtPayload>(token: string): T | null {
	const secret = process.env['JWT_SECRET'];

	if (!secret) {
		throw new Error('JWT_SECRET is not defined');
	}

	try {
		const result = jwt.verify(token, secret);
		return result as T;
	} catch {
		return null;
	}
}

export function generateVerificationCode() {
	if (process.env['NODE_ENV'] === 'production') {
		return Math.floor(100000 + Math.random() * 900000).toString();
	} else {
		return '123456';
	}
}
