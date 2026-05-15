import { generateToken } from './tokens';
import { JwtToken, Session } from './types';

interface CreateSessionArgs {
	user: JwtToken['payload'];
	profile: { firstName: string; lastName: string; avatar: string | null };
	hostname?: string;
}

export function createSession({ user, profile, hostname }: CreateSessionArgs) {
	const next = user.verified ? '/' : '/auth/activate';

	const access = generateToken({ id: user.id, email: user.email, hostname }, { expiresIn: process.env['NODE_ENV'] === 'production' ? '1d' : '20d' });
	const refresh = generateToken({ id: user.id, email: user.email, hostname }, { expiresIn: '30d' });

	return { access, refresh, next, user, profile } satisfies Session;
}
