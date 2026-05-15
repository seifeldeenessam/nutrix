import z from 'zod';

// ============================================================================
// Connection Context Types
// ============================================================================

/**
 * Represents an authenticated WebSocket connection context.
 * This is the data you'll attach to each WebSocket connection after authentication.
 */
export interface ConnectionContext {
	/** Unique connection identifier */
	connectionId: string;
	/** Tenant identifier for multi-tenancy isolation */
	tenantId: string;
	/** Database schema name for the tenant */
	schemaName: string;
	/** Authenticated user ID */
	userId: string;
	/** User email */
	userEmail: string;
	/** Whether this is a staff member or customer */
	userType: 'staff' | 'customer';
	/** Hostname the connection was established from */
	hostname: string;
	/** Timestamp when connection was established */
	connectedAt: Date;
	/** Channels/rooms the connection has subscribed to */
	subscriptions: Set<string>;
}

/**
 * Partial context used during connection authentication phase
 */
export interface PendingConnectionContext {
	connectionId: string;
	hostname: string;
	connectedAt: Date;
}

// ============================================================================
// Message Types
// ============================================================================

/**
 * Base structure for all WebSocket messages
 */
export const BaseMessageSchema = z.object({
	/** Message type identifier */
	type: z.string().min(1),
	/** Optional correlation ID for request-response patterns */
	correlationId: z.uuid().optional(),
	/** Message timestamp */
	timestamp: z.number().optional()
});
export type BaseMessage = z.infer<typeof BaseMessageSchema>;

/**
 * Inbound message from client to server
 */
export const InboundMessageSchema = BaseMessageSchema.extend({
	/** Message payload - structure depends on message type */
	payload: z.record(z.string(), z.unknown()).optional()
});
export type InboundMessage = z.infer<typeof InboundMessageSchema>;

/**
 * Outbound message from server to client
 */
export const OutboundMessageSchema = BaseMessageSchema.extend({
	/** Message payload */
	payload: z.record(z.string(), z.unknown()).optional(),
	/** Whether this is an error response */
	error: z.boolean().optional(),
	/** Error message if error is true */
	errorMessage: z.string().optional()
});
export type OutboundMessage = z.infer<typeof OutboundMessageSchema>;

// ============================================================================
// Standard Message Types
// ============================================================================

/** System message types */
export type SystemMessageType = 'connection:established' | 'connection:error' | 'connection:ping' | 'connection:pong' | 'subscription:success' | 'subscription:error' | 'unsubscription:success';

/** Subscription message types */
export type SubscriptionMessageType = 'subscribe' | 'unsubscribe';

// ============================================================================
// Subscription Schemas
// ============================================================================

export const SubscribeMessageSchema = z.object({
	type: z.literal('subscribe'),
	payload: z.object({
		/** Channel to subscribe to (e.g., 'orders', 'orders:123', 'inventory') */
		channel: z.string().min(1)
	})
});

export type SubscribeMessage = z.infer<typeof SubscribeMessageSchema>;

export const UnsubscribeMessageSchema = z.object({
	type: z.literal('unsubscribe'),
	payload: z.object({
		channel: z.string().min(1)
	})
});

export type UnsubscribeMessage = z.infer<typeof UnsubscribeMessageSchema>;

// ============================================================================
// Event Types for Broadcasting
// ============================================================================

/**
 * Standard event categories for the store
 */
export type StoreEventCategory = 'order' | 'product' | 'inventory' | 'cart' | 'user' | 'notification';

/**
 * Event actions
 */
export type EventAction = 'created' | 'updated' | 'deleted' | 'status_changed';

/**
 * Constructs event type string (e.g., 'order:created', 'product:updated')
 */
export type EventType<C extends string = string, A extends string = string> = `${C}:${A}`;

/**
 * Broadcast event structure
 */
export interface BroadcastEvent<T = unknown> {
	/** Event type (e.g., 'order:created') */
	type: string;
	/** Event payload */
	payload: T;
	/** Tenant ID this event belongs to */
	tenantId: string;
	/** Optional: specific channel to broadcast to */
	channel?: string;
	/** Optional: specific user IDs to send to */
	targetUserIds?: string[];
	/** Optional: exclude these user IDs */
	excludeUserIds?: string[];
	/** Event timestamp */
	timestamp: number;
}

// ============================================================================
// Message Handler Types
// ============================================================================

/**
 * Result of a message handler execution
 */
export interface HandlerResult<T = unknown> {
	/** Whether the handler succeeded */
	success: boolean;
	/** Response payload to send back */
	response?: T;
	/** Error message if failed */
	error?: string;
	/** Whether to broadcast this result to other connections */
	broadcast?: BroadcastEvent;
}

/**
 * Message handler function signature.
 * You'll implement the actual handler with your WebSocket library.
 */
export type MessageHandler<TPayload = unknown, TResponse = unknown> = (payload: TPayload, context: ConnectionContext) => Promise<HandlerResult<TResponse>> | HandlerResult<TResponse>;

/**
 * Handler registration entry
 */
export interface HandlerRegistration<TPayload = unknown, TResponse = unknown> {
	/** Zod schema for validating the payload */
	schema?: z.ZodSchema<TPayload>;
	/** The handler function */
	handler: MessageHandler<TPayload, TResponse>;
	/** Whether authentication is required (default: true) */
	requiresAuth?: boolean;
	/** Required user types (empty = all authenticated users) */
	allowedUserTypes?: Array<'staff' | 'customer'>;
}

// ============================================================================
// Connection State Types
// ============================================================================

/**
 * Connection health status
 */
export type ConnectionStatus = 'connecting' | 'connected' | 'authenticated' | 'disconnecting' | 'disconnected';

/**
 * Reason for disconnection
 */
export type DisconnectReason = 'client_close' | 'server_close' | 'auth_failed' | 'auth_timeout' | 'heartbeat_timeout' | 'error' | 'shutdown';

/**
 * Connection metrics for monitoring
 */
export interface ConnectionMetrics {
	connectionId: string;
	tenantId: string;
	userId: string;
	connectedAt: Date;
	lastMessageAt: Date;
	messagesReceived: number;
	messagesSent: number;
	subscriptionCount: number;
}
