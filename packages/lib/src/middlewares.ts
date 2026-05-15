import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { getClientIp } from './utils';

interface UserLocals {
	id: string;
	roles: { permissions: { resource: string; action: string }[] }[];
}

export function withPermission(resource: string, action: string): RequestHandler {
	return async function (_req: Request, res: Response, next: NextFunction) {
		try {
			const user = res.locals['user'] as UserLocals | undefined;

			if (!user) {
				throw new Error('Unauthorized');
			}

			const hasPermission = user.roles.some((role) => role.permissions.some((p) => p.resource === resource && p.action === action));

			if (!hasPermission) {
				if (process.env['NODE_ENV'] !== 'production') {
					console.warn(`\x1b[31m🔒 Permission Denied\x1b[0m\nUser\t\t\x1b[33m${user.id}\x1b[0m\nResource\t\x1b[33m${resource}:${action}\x1b[0m\n`);
				}

				throw new Error('Forbidden');
			}

			if (process.env['NODE_ENV'] !== 'production') {
				console.info(`\x1b[32m✅ Permission Granted\x1b[0m\nUser\t\t\x1b[33m${user.id}\x1b[0m\nResource\t\x1b[33m${resource}:${action}\x1b[0m\n`);
			}

			return next();
		} catch (error) {
			return next(error);
		}
	};
}

type ExpressError = Error & {
	status?: number;
	code?: string;
	cause?: unknown;
};

function resolveStatus(error: ExpressError): number {
	if (typeof error.status === 'number') {
		return error.status;
	}

	switch (error.code) {
		case 'P2002':
			return 409;
		case 'P2025':
			return 404;
		default:
			break;
	}

	const message = error.message ?? '';

	if (/unauthorized/i.test(message)) {
		return 401;
	}

	if (/forbidden/i.test(message) || /not allowed by cors/i.test(message)) {
		return 403;
	}

	if (/not found/i.test(message)) {
		return 404;
	}

	if (/already exists/i.test(message) || /conflict/i.test(message)) {
		return 409;
	}

	if (/validation/i.test(message) || /invalid/i.test(message) || /must be/i.test(message) || /bad request/i.test(message)) {
		return 400;
	}

	return 500;
}

function extractDetails(error: ExpressError): unknown {
	if (!error.cause) {
		return undefined;
	}

	if (typeof error.cause === 'string') {
		return error.cause;
	}

	if (error.cause instanceof Error) {
		return error.cause.message;
	}

	if (typeof error.cause === 'object') {
		try {
			return JSON.parse(JSON.stringify(error.cause));
		} catch {
			return undefined;
		}
	}

	return undefined;
}

export function withErrorBoundary(error: ExpressError, req: Request, res: Response, _next: NextFunction) {
	const status = resolveStatus(error);
	const message = error.message || 'Internal server error';
	const details = extractDetails(error);
	// const stack = error.stack ? error.stack.split('\n') : undefined;

	const payload: Record<string, unknown> = { message: message.startsWith('Validation failed:') ? 'Invalid payload' : message };

	if (details !== undefined) {
		payload['details'] = details;
	}

	if (process.env['NODE_ENV'] !== 'production') {
		console.error(
			`\x1b[31m❌ Errored Request\x1b[0m\nMethod\t\t\x1b[33m${req.method}\x1b[0m\nURL\t\t\x1b[33m${req.originalUrl}\x1b[0m\nIP\t\t\x1b[33m${getClientIp(req)}\x1b[0m\nHostname\t\x1b[33m${req.hostname}\x1b[0m\nStatus\t\t\x1b[33m${status}\x1b[0m\nMessage\t\t\x1b[33m${error.message}\x1b[0m\n`
		);
	}

	res.status(status).json(payload);
}

export const withRequestLogging: RequestHandler = (req, res, next) => {
	if (process.env['NODE_ENV'] !== 'production' && process.env['LOG_REQUESTS'] === 'true') {
		console.info(
			`\x1b[34m🚀 Incoming Request\x1b[0m\nMethod\t\t\x1b[33m${req.method}\x1b[0m\nURL\t\t\x1b[33m${req.url}\x1b[0m\nIP\t\t\x1b[33m${getClientIp(req)}\x1b[0m\nHostname\t\x1b[33m${req.hostname}\x1b[0m\nStatus\t\t\x1b[33m${res.statusCode}\x1b[0m\n`
		);
	}

	next();
};
