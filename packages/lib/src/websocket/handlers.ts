import type z from 'zod';
import type { ConnectionContext, HandlerRegistration, HandlerResult, InboundMessage } from './types';

// ============================================================================
// Handler Registry
// ============================================================================

/**
 * Registry for WebSocket message handlers.
 * Provides validation, authorization, and routing of incoming messages.
 *
 * @example
 * ```typescript
 * const handlers = new HandlerRegistry();
 *
 * // Register a handler with schema validation
 * handlers.register('order:get', {
 *   schema: z.object({ orderId: z.string().uuid() }),
 *   handler: async (payload, context) => {
 *     const order = await getOrder(payload.orderId, context.tenantId);
 *     return { success: true, response: order };
 *   },
 *   allowedUserTypes: ['staff']
 * });
 *
 * // Handle incoming message
 * const result = await handlers.handle(message, connectionContext);
 * ```
 */
export class HandlerRegistry {
	private handlers = new Map<string, HandlerRegistration>();

	// ========================================================================
	// Registration
	// ========================================================================

	/**
	 * Register a message handler
	 */
	register<TPayload = unknown, TResponse = unknown>(messageType: string, registration: HandlerRegistration<TPayload, TResponse>): void {
		this.handlers.set(messageType, registration as HandlerRegistration);
	}

	/**
	 * Register multiple handlers at once
	 */
	registerAll(handlers: Record<string, HandlerRegistration>): void {
		for (const [type, registration] of Object.entries(handlers)) {
			this.register(type, registration);
		}
	}

	/**
	 * Unregister a handler
	 */
	unregister(messageType: string): boolean {
		return this.handlers.delete(messageType);
	}

	/**
	 * Check if a handler exists for a message type
	 */
	has(messageType: string): boolean {
		return this.handlers.has(messageType);
	}

	/**
	 * Get all registered message types
	 */
	getRegisteredTypes(): string[] {
		return Array.from(this.handlers.keys());
	}

	// ========================================================================
	// Message Handling
	// ========================================================================

	/**
	 * Handle an incoming message
	 */
	async handle(message: InboundMessage, context: ConnectionContext): Promise<HandlerResult> {
		const { type, payload } = message;

		// Find handler
		const registration = this.handlers.get(type);
		if (!registration) {
			return {
				success: false,
				error: `Unknown message type: ${type}`
			};
		}

		// Check authentication
		if (registration.requiresAuth !== false && !context.userId) {
			return {
				success: false,
				error: 'Authentication required'
			};
		}

		// Check user type authorization
		if (registration.allowedUserTypes && registration.allowedUserTypes.length > 0) {
			if (!registration.allowedUserTypes.includes(context.userType)) {
				return {
					success: false,
					error: 'Unauthorized: insufficient permissions'
				};
			}
		}

		// Validate payload if schema provided
		if (registration.schema) {
			const validation = registration.schema.safeParse(payload);
			if (!validation.success) {
				const issues = validation.error.issues ?? [];
				const errorMessages = issues.map((issue: { message: string }) => issue.message).join(', ');
				return {
					success: false,
					error: `Validation error: ${errorMessages}`
				};
			}
		}

		// Execute handler
		try {
			return await registration.handler(payload, context);
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : 'Handler execution failed';
			return {
				success: false,
				error: errorMessage
			};
		}
	}
}

// ============================================================================
// Handler Builder (Fluent API)
// ============================================================================

/**
 * Fluent builder for creating handlers with type safety
 *
 * @example
 * ```typescript
 * const handler = createHandler()
 *   .withSchema(z.object({ orderId: z.string().uuid() }))
 *   .staffOnly()
 *   .handle(async (payload, context) => {
 *     // payload is typed based on schema
 *     return { success: true, response: { order: {} } };
 *   });
 *
 * registry.register('order:get', handler);
 * ```
 */
export class HandlerBuilder<TPayload = unknown, TResponse = unknown> {
	private schema?: z.ZodSchema<TPayload>;
	private requiresAuth = true;
	private allowedUserTypes?: Array<'staff' | 'customer'>;

	/**
	 * Set validation schema for the payload
	 */
	withSchema<T>(schema: z.ZodSchema<T>): HandlerBuilder<T, TResponse> {
		const builder = new HandlerBuilder<T, TResponse>();
		builder.schema = schema;
		builder.requiresAuth = this.requiresAuth;
		builder.allowedUserTypes = this.allowedUserTypes;
		return builder;
	}

	/**
	 * Allow unauthenticated access
	 */
	public(): this {
		this.requiresAuth = false;
		return this;
	}

	/**
	 * Require authentication (default)
	 */
	authenticated(): this {
		this.requiresAuth = true;
		return this;
	}

	/**
	 * Only allow staff members
	 */
	staffOnly(): this {
		this.allowedUserTypes = ['staff'];
		return this;
	}

	/**
	 * Only allow customers
	 */
	customerOnly(): this {
		this.allowedUserTypes = ['customer'];
		return this;
	}

	/**
	 * Allow specific user types
	 */
	allowUserTypes(types: Array<'staff' | 'customer'>): this {
		this.allowedUserTypes = types;
		return this;
	}

	/**
	 * Define the handler function and build the registration
	 */
	handle(handler: (payload: TPayload, context: ConnectionContext) => Promise<HandlerResult<TResponse>> | HandlerResult<TResponse>): HandlerRegistration<TPayload, TResponse> {
		return {
			schema: this.schema,
			handler,
			requiresAuth: this.requiresAuth,
			allowedUserTypes: this.allowedUserTypes
		};
	}
}

/**
 * Create a new handler builder
 */
export function createHandler<TPayload = unknown, TResponse = unknown>(): HandlerBuilder<TPayload, TResponse> {
	return new HandlerBuilder<TPayload, TResponse>();
}

// ============================================================================
// Pre-built System Handlers
// ============================================================================

import type { ClientRegistry } from './registry';

/**
 * Create system handlers for ping/pong and subscriptions.
 * You'll register these with your HandlerRegistry.
 *
 * @example
 * ```typescript
 * const systemHandlers = createSystemHandlers(registry);
 * handlers.registerAll(systemHandlers);
 * ```
 */
export function createSystemHandlers<TConnection>(clientRegistry: ClientRegistry<TConnection>): Record<string, HandlerRegistration> {
	return {
		ping: {
			handler: (payload: unknown) => {
				const p = payload as { timestamp?: number } | undefined;
				return {
					success: true,
					response: {
						type: 'pong',
						payload: {
							timestamp: p?.timestamp ?? Date.now(),
							serverTime: Date.now()
						}
					}
				};
			}
		},

		subscribe: {
			handler: (payload: unknown, context: ConnectionContext) => {
				const p = payload as { channel: string };
				const { channel } = p;

				// Add subscription
				const added = clientRegistry.subscribeToChannel(context.connectionId, channel);

				if (added) {
					return {
						success: true,
						response: {
							type: 'subscription:success',
							payload: { channel }
						}
					};
				}

				return {
					success: false,
					error: `Failed to subscribe to channel: ${channel}`
				};
			}
		},

		unsubscribe: {
			handler: (payload: unknown, context: ConnectionContext) => {
				const p = payload as { channel: string };
				const { channel } = p;

				// Remove subscription
				clientRegistry.unsubscribeFromChannel(context.connectionId, channel);

				return {
					success: true,
					response: {
						type: 'unsubscription:success',
						payload: { channel }
					}
				};
			}
		}
	};
}
