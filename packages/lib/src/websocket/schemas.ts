import z from 'zod';

// ============================================================================
// Common Event Payload Schemas
// ============================================================================

/**
 * Order event payload schema
 */
export const OrderEventPayloadSchema = z.object({
	orderId: z.uuid(),
	orderNumber: z.string().optional(),
	status: z.string().optional(),
	customerId: z.uuid().optional(),
	totalAmount: z.string().optional(),
	updatedFields: z.array(z.string()).optional()
});
export type OrderEventPayload = z.infer<typeof OrderEventPayloadSchema>;

/**
 * Product event payload schema
 */
export const ProductEventPayloadSchema = z.object({
	productId: z.uuid(),
	sku: z.string().optional(),
	name: z.string().optional(),
	updatedFields: z.array(z.string()).optional()
});
export type ProductEventPayload = z.infer<typeof ProductEventPayloadSchema>;

/**
 * Inventory event payload schema
 */
export const InventoryEventPayloadSchema = z.object({
	productId: z.uuid(),
	variantId: z.uuid().optional(),
	sku: z.string().optional(),
	previousQuantity: z.number().optional(),
	newQuantity: z.number(),
	reason: z.enum(['sale', 'restock', 'adjustment', 'return']).optional()
});
export type InventoryEventPayload = z.infer<typeof InventoryEventPayloadSchema>;

/**
 * Cart event payload schema
 */
export const CartEventPayloadSchema = z.object({
	cartId: z.uuid(),
	customerId: z.uuid().optional(),
	itemCount: z.number().optional(),
	totalAmount: z.string().optional()
});
export type CartEventPayload = z.infer<typeof CartEventPayloadSchema>;

/**
 * Notification event payload schema
 */
export const NotificationEventPayloadSchema = z.object({
	notificationId: z.uuid(),
	title: z.string(),
	message: z.string(),
	severity: z.enum(['info', 'warning', 'error', 'success']).optional(),
	actionUrl: z.url().optional()
});
export type NotificationEventPayload = z.infer<typeof NotificationEventPayloadSchema>;

// ============================================================================
// Client-to-Server Message Schemas
// ============================================================================

/**
 * Ping message for keepalive
 */
export const PingMessageSchema = z.object({
	type: z.literal('ping'),
	payload: z.object({ timestamp: z.number().optional() }).optional()
});
export type PingMessage = z.infer<typeof PingMessageSchema>;

/**
 * Subscribe to a channel
 */
export const SubscribeMessageSchema = z.object({
	type: z.literal('subscribe'),
	payload: z.object({
		channel: z.string().min(1).max(100),
		/** Optional filter for the subscription */
		filter: z.record(z.string(), z.unknown()).optional()
	})
});
export type SubscribeMessage = z.infer<typeof SubscribeMessageSchema>;

/**
 * Unsubscribe from a channel
 */
export const UnsubscribeMessageSchema = z.object({
	type: z.literal('unsubscribe'),
	payload: z.object({
		channel: z.string().min(1).max(100)
	})
});
export type UnsubscribeMessage = z.infer<typeof UnsubscribeMessageSchema>;

// ============================================================================
// Server-to-Client Message Schemas
// ============================================================================

/**
 * Connection established message
 */
export const ConnectionEstablishedSchema = z.object({
	type: z.literal('connection:established'),
	payload: z.object({
		connectionId: z.string(),
		userId: z.uuid(),
		userType: z.enum(['staff', 'customer']),
		serverTime: z.number()
	})
});
export type ConnectionEstablishedMessage = z.infer<typeof ConnectionEstablishedSchema>;

/**
 * Connection error message
 */
export const ConnectionErrorSchema = z.object({
	type: z.literal('connection:error'),
	error: z.literal(true),
	errorMessage: z.string(),
	payload: z
		.object({
			code: z.string().optional(),
			reconnectAllowed: z.boolean().optional()
		})
		.optional()
});
export type ConnectionErrorMessage = z.infer<typeof ConnectionErrorSchema>;

/**
 * Pong response to ping
 */
export const PongMessageSchema = z.object({
	type: z.literal('pong'),
	payload: z.object({
		timestamp: z.number(),
		serverTime: z.number()
	})
});
export type PongMessage = z.infer<typeof PongMessageSchema>;

/**
 * Subscription confirmation
 */
export const SubscriptionSuccessSchema = z.object({
	type: z.literal('subscription:success'),
	payload: z.object({
		channel: z.string()
	})
});
export type SubscriptionSuccessMessage = z.infer<typeof SubscriptionSuccessSchema>;

/**
 * Subscription error
 */
export const SubscriptionErrorSchema = z.object({
	type: z.literal('subscription:error'),
	error: z.literal(true),
	errorMessage: z.string(),
	payload: z.object({
		channel: z.string()
	})
});
export type SubscriptionErrorMessage = z.infer<typeof SubscriptionErrorSchema>;

// ============================================================================
// Generic Event Schema Factory
// ============================================================================

/**
 * Creates a typed event schema for a specific event type
 */
export function createEventSchema<T extends z.ZodSchema>(eventType: string, payloadSchema: T) {
	return z.object({
		type: z.literal(eventType),
		payload: payloadSchema,
		timestamp: z.number()
	});
}

// ============================================================================
// Pre-defined Event Schemas
// ============================================================================

export const OrderCreatedEventSchema = createEventSchema('order:created', OrderEventPayloadSchema);
export const OrderUpdatedEventSchema = createEventSchema('order:updated', OrderEventPayloadSchema);
export const OrderStatusChangedEventSchema = createEventSchema('order:status_changed', OrderEventPayloadSchema);

export const ProductCreatedEventSchema = createEventSchema('product:created', ProductEventPayloadSchema);
export const ProductUpdatedEventSchema = createEventSchema('product:updated', ProductEventPayloadSchema);
export const ProductDeletedEventSchema = createEventSchema('product:deleted', ProductEventPayloadSchema);

export const InventoryUpdatedEventSchema = createEventSchema('inventory:updated', InventoryEventPayloadSchema);

export const CartUpdatedEventSchema = createEventSchema('cart:updated', CartEventPayloadSchema);

export const NotificationEventSchema = createEventSchema('notification:received', NotificationEventPayloadSchema);
