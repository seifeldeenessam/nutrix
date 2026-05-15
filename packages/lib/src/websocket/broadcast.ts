import type { ClientRegistry } from './registry';
import type { BroadcastEvent, ConnectionContext, OutboundMessage } from './types';

// ============================================================================
// Types
// ============================================================================

/**
 * Function that sends data to a connection.
 * You'll implement this with your WebSocket library.
 */
export type SendFunction<TConnection> = (connection: TConnection, data: string) => void;

/**
 * Options for broadcast operations
 */
export interface BroadcastOptions {
	/** Exclude these connection IDs from the broadcast */
	excludeConnectionIds?: string[];
	/** Only send to these user IDs */
	targetUserIds?: string[];
	/** Exclude these user IDs */
	excludeUserIds?: string[];
	/** Only send to connections of this user type */
	userType?: 'staff' | 'customer';
}

// ============================================================================
// Broadcaster Class
// ============================================================================

/**
 * Handles broadcasting messages to WebSocket connections.
 * Library-agnostic - you provide the send function for your WebSocket library.
 *
 * @example
 * ```typescript
 * const broadcaster = new Broadcaster(registry, (ws, data) => {
 *   if (ws.readyState === WebSocket.OPEN) {
 *     ws.send(data);
 *   }
 * });
 *
 * // Broadcast to all tenant connections
 * broadcaster.toTenant(tenantId, { type: 'order:created', payload: order });
 *
 * // Broadcast to specific channel
 * broadcaster.toChannel(tenantId, 'orders', { type: 'order:updated', payload: order });
 * ```
 */
export class Broadcaster<TConnection> {
	constructor(
		private readonly registry: ClientRegistry<TConnection>,
		private readonly sendFn: SendFunction<TConnection>
	) {}

	// ========================================================================
	// Core Broadcast Methods
	// ========================================================================

	/**
	 * Broadcast a message to all connections for a tenant
	 */
	toTenant(tenantId: string, message: OutboundMessage, options: BroadcastOptions = {}): number {
		const connections = this.registry.getConnectionsForTenant(tenantId);
		return this.broadcastToConnections(connections, message, options);
	}

	/**
	 * Send a message to a specific user (all their connections)
	 */
	toUser(tenantId: string, userId: string, message: OutboundMessage): number {
		const connections = this.registry.getConnectionsForUser(tenantId, userId);
		return this.broadcastToConnections(connections, message);
	}

	/**
	 * Broadcast to all connections subscribed to a channel
	 */
	toChannel(tenantId: string, channel: string, message: OutboundMessage, options: BroadcastOptions = {}): number {
		const connections = this.registry.getConnectionsForChannel(tenantId, channel);
		return this.broadcastToConnections(connections, message, options);
	}

	/**
	 * Send to a specific connection by ID
	 */
	toConnection(connectionId: string, message: OutboundMessage): boolean {
		const connection = this.registry.get(connectionId);
		if (!connection) return false;

		const data = this.serializeMessage(message);
		this.sendFn(connection, data);
		return true;
	}

	/**
	 * Broadcast based on a BroadcastEvent
	 */
	event(event: BroadcastEvent): number {
		const message: OutboundMessage = {
			type: event.type,
			payload: event.payload as Record<string, unknown>,
			timestamp: event.timestamp
		};

		const options: BroadcastOptions = {
			targetUserIds: event.targetUserIds,
			excludeUserIds: event.excludeUserIds
		};

		// If channel specified, broadcast to channel subscribers
		if (event.channel) {
			return this.toChannel(event.tenantId, event.channel, message, options);
		}

		// Otherwise broadcast to all tenant connections
		return this.toTenant(event.tenantId, message, options);
	}

	// ========================================================================
	// Specialized Broadcast Methods
	// ========================================================================

	/**
	 * Broadcast to all staff members in a tenant
	 */
	toStaff(tenantId: string, message: OutboundMessage, options: BroadcastOptions = {}): number {
		return this.toTenant(tenantId, message, { ...options, userType: 'staff' });
	}

	/**
	 * Broadcast to all customers in a tenant
	 */
	toCustomers(tenantId: string, message: OutboundMessage, options: BroadcastOptions = {}): number {
		return this.toTenant(tenantId, message, { ...options, userType: 'customer' });
	}

	/**
	 * Broadcast to multiple specific users
	 */
	toUsers(tenantId: string, userIds: string[], message: OutboundMessage): number {
		let count = 0;
		for (const userId of userIds) {
			count += this.toUser(tenantId, userId, message);
		}
		return count;
	}

	// ========================================================================
	// Helper Methods
	// ========================================================================

	/**
	 * Internal method to broadcast to a list of connections with filtering
	 */
	private broadcastToConnections(connections: Array<{ connection: TConnection; context: ConnectionContext }>, message: OutboundMessage, options: BroadcastOptions = {}): number {
		const { excludeConnectionIds, targetUserIds, excludeUserIds, userType } = options;

		const data = this.serializeMessage(message);
		let sentCount = 0;

		for (const { connection, context } of connections) {
			// Filter by connection ID exclusion
			if (excludeConnectionIds?.includes(context.connectionId)) {
				continue;
			}

			// Filter by target user IDs
			if (targetUserIds && !targetUserIds.includes(context.userId)) {
				continue;
			}

			// Filter by excluded user IDs
			if (excludeUserIds?.includes(context.userId)) {
				continue;
			}

			// Filter by user type
			if (userType && context.userType !== userType) {
				continue;
			}

			this.sendFn(connection, data);
			sentCount++;
		}

		return sentCount;
	}

	/**
	 * Serialize a message to JSON string
	 */
	private serializeMessage(message: OutboundMessage): string {
		return JSON.stringify({ ...message, timestamp: message.timestamp ?? Date.now() });
	}
}

// ============================================================================
// Factory Function
// ============================================================================

/**
 * Create a broadcaster instance
 */
export function createBroadcaster<TConnection>(registry: ClientRegistry<TConnection>, sendFn: SendFunction<TConnection>): Broadcaster<TConnection> {
	return new Broadcaster(registry, sendFn);
}

// ============================================================================
// Event Builder Helpers
// ============================================================================

/**
 * Helper to create a BroadcastEvent
 */
export function createBroadcastEvent<T>(type: string, tenantId: string, payload: T, options: Partial<Pick<BroadcastEvent, 'channel' | 'targetUserIds' | 'excludeUserIds'>> = {}): BroadcastEvent<T> {
	return { type, tenantId, payload, timestamp: Date.now(), ...options };
}

/**
 * Pre-configured event creators for common scenarios
 */
export const events = {
	orderCreated(tenantId: string, payload: { orderId: string; orderNumber?: string; customerId?: string }) {
		return createBroadcastEvent('order:created', tenantId, payload, { channel: 'orders' });
	},

	orderUpdated(tenantId: string, payload: { orderId: string; status?: string; updatedFields?: string[] }, customerId?: string) {
		return createBroadcastEvent('order:updated', tenantId, payload, { channel: 'orders', targetUserIds: customerId ? [customerId] : undefined });
	},

	orderStatusChanged(tenantId: string, payload: { orderId: string; orderNumber?: string; status: string; previousStatus?: string }, customerId?: string) {
		return createBroadcastEvent('order:status_changed', tenantId, payload, { channel: 'orders', targetUserIds: customerId ? [customerId] : undefined });
	},

	productUpdated(tenantId: string, payload: { productId: string; updatedFields?: string[] }) {
		return createBroadcastEvent('product:updated', tenantId, payload, { channel: 'products' });
	},

	inventoryUpdated(tenantId: string, payload: { productId: string; variantId?: string; previousQuantity?: number; newQuantity: number }) {
		return createBroadcastEvent('inventory:updated', tenantId, payload, { channel: 'inventory' });
	},

	notification(tenantId: string, payload: { title: string; message: string; severity?: 'info' | 'warning' | 'error' | 'success' }, targetUserIds?: string[]) {
		return createBroadcastEvent('notification:received', tenantId, payload, { targetUserIds });
	}
};
