// Types
export type {
	BaseMessage,
	BroadcastEvent,
	ConnectionContext,
	ConnectionMetrics,
	ConnectionStatus,
	DisconnectReason,
	EventAction,
	EventType,
	HandlerRegistration,
	HandlerResult,
	InboundMessage,
	MessageHandler,
	OutboundMessage,
	PendingConnectionContext,
	StoreEventCategory,
	SubscribeMessage,
	SubscriptionMessageType,
	SystemMessageType,
	UnsubscribeMessage
} from './types';

// Schemas
export { BaseMessageSchema, InboundMessageSchema, OutboundMessageSchema, SubscribeMessageSchema, UnsubscribeMessageSchema } from './types';

export {
	CartEventPayloadSchema,
	CartUpdatedEventSchema,
	ConnectionErrorSchema,
	// Server-to-client message schemas
	ConnectionEstablishedSchema,
	// Factory
	createEventSchema,
	InventoryEventPayloadSchema,
	InventoryUpdatedEventSchema,
	NotificationEventPayloadSchema,
	NotificationEventSchema,
	// Event schemas
	OrderCreatedEventSchema,
	// Event payload schemas
	OrderEventPayloadSchema,
	OrderStatusChangedEventSchema,
	OrderUpdatedEventSchema,
	// Client-to-server message schemas
	PingMessageSchema,
	PongMessageSchema,
	ProductCreatedEventSchema,
	ProductDeletedEventSchema,
	ProductEventPayloadSchema,
	ProductUpdatedEventSchema,
	SubscribeMessageSchema as SubscribeSchema,
	SubscriptionErrorSchema,
	SubscriptionSuccessSchema,
	UnsubscribeMessageSchema as UnsubscribeSchema
} from './schemas';

export type {
	CartEventPayload,
	ConnectionErrorMessage,
	ConnectionEstablishedMessage,
	InventoryEventPayload,
	NotificationEventPayload,
	OrderEventPayload,
	PingMessage,
	PongMessage,
	ProductEventPayload,
	SubscriptionErrorMessage,
	SubscriptionSuccessMessage
} from './schemas';

// Registry
export { ClientRegistry } from './registry';

// Broadcast
export { Broadcaster, createBroadcaster, createBroadcastEvent, events } from './broadcast';
export type { BroadcastOptions, SendFunction } from './broadcast';

// Handlers
export { createHandler, createSystemHandlers, HandlerBuilder, HandlerRegistry } from './handlers';
