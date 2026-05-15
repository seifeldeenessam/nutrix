import type { ConnectionContext, ConnectionMetrics } from './types';

// ============================================================================
// Client Registry
// ============================================================================

/**
 * Registry for managing WebSocket connections.
 * This is a library-agnostic registry - you'll wrap your actual WebSocket
 * connections with this to enable broadcasting and connection management.
 *
 * @example
 * ```typescript
 * const registry = new ClientRegistry<WebSocket>();
 *
 * // On connection authenticated
 * registry.add(ws, connectionContext);
 *
 * // On disconnect
 * registry.remove(connectionContext.connectionId);
 *
 * // Broadcasting
 * registry.broadcastToTenant(tenantId, message, sendFn);
 * ```
 */
export class ClientRegistry<WSConnection> {
	/** Map of connectionId -> connection object */
	private connections = new Map<string, WSConnection>();

	/** Map of connectionId -> connection context */
	private contexts = new Map<string, ConnectionContext>();

	/** Map of tenantId -> Set of connectionIds */
	private tenantConnections = new Map<string, Set<string>>();

	/** Map of `${tenantId}:${userId}` -> Set of connectionIds */
	private userConnections = new Map<string, Set<string>>();

	/** Map of `${tenantId}:${channel}` -> Set of connectionIds */
	private channelSubscriptions = new Map<string, Set<string>>();

	// ========================================================================
	// Connection Management
	// ========================================================================

	/**
	 * Add a connection to the registry
	 */
	add(connection: WSConnection, context: ConnectionContext): void {
		const { connectionId, tenantId, userId } = context;

		// Store connection and context
		this.connections.set(connectionId, connection);
		this.contexts.set(connectionId, context);

		// Index by tenant
		if (!this.tenantConnections.has(tenantId)) {
			this.tenantConnections.set(tenantId, new Set());
		}
		this.tenantConnections.get(tenantId)!.add(connectionId);

		// Index by user
		const userKey = `${tenantId}:${userId}`;
		if (!this.userConnections.has(userKey)) {
			this.userConnections.set(userKey, new Set());
		}
		this.userConnections.get(userKey)!.add(connectionId);
	}

	/**
	 * Remove a connection from the registry
	 */
	remove(connectionId: string): ConnectionContext | undefined {
		const context = this.contexts.get(connectionId);
		if (!context) return undefined;

		const { tenantId, userId } = context;

		// Remove from main maps
		this.connections.delete(connectionId);
		this.contexts.delete(connectionId);

		// Remove from tenant index
		const tenantConns = this.tenantConnections.get(tenantId);
		if (tenantConns) {
			tenantConns.delete(connectionId);
			if (tenantConns.size === 0) {
				this.tenantConnections.delete(tenantId);
			}
		}

		// Remove from user index
		const userKey = `${tenantId}:${userId}`;
		const userConns = this.userConnections.get(userKey);
		if (userConns) {
			userConns.delete(connectionId);
			if (userConns.size === 0) {
				this.userConnections.delete(userKey);
			}
		}

		// Remove from all channel subscriptions
		for (const channel of context.subscriptions) {
			this.unsubscribeFromChannel(connectionId, channel);
		}

		return context;
	}

	/**
	 * Get a connection by ID
	 */
	get(connectionId: string): WSConnection | undefined {
		return this.connections.get(connectionId);
	}

	/**
	 * Get connection context by ID
	 */
	getContext(connectionId: string): ConnectionContext | undefined {
		return this.contexts.get(connectionId);
	}

	/**
	 * Check if a connection exists
	 */
	has(connectionId: string): boolean {
		return this.connections.has(connectionId);
	}

	// ========================================================================
	// Subscription Management
	// ========================================================================

	/**
	 * Subscribe a connection to a channel
	 */
	subscribeToChannel(connectionId: string, channel: string): boolean {
		const context = this.contexts.get(connectionId);
		if (!context) return false;

		const channelKey = `${context.tenantId}:${channel}`;

		// Add to channel index
		if (!this.channelSubscriptions.has(channelKey)) {
			this.channelSubscriptions.set(channelKey, new Set());
		}
		this.channelSubscriptions.get(channelKey)!.add(connectionId);

		// Track in context
		context.subscriptions.add(channel);

		return true;
	}

	/**
	 * Unsubscribe a connection from a channel
	 */
	unsubscribeFromChannel(connectionId: string, channel: string): boolean {
		const context = this.contexts.get(connectionId);
		if (!context) return false;

		const channelKey = `${context.tenantId}:${channel}`;

		// Remove from channel index
		const channelConns = this.channelSubscriptions.get(channelKey);
		if (channelConns) {
			channelConns.delete(connectionId);
			if (channelConns.size === 0) {
				this.channelSubscriptions.delete(channelKey);
			}
		}

		// Remove from context
		context.subscriptions.delete(channel);

		return true;
	}

	/**
	 * Get all channels a connection is subscribed to
	 */
	getSubscriptions(connectionId: string): string[] {
		const context = this.contexts.get(connectionId);
		return context ? Array.from(context.subscriptions) : [];
	}

	// ========================================================================
	// Query Methods
	// ========================================================================

	/**
	 * Get all connections for a tenant
	 */
	getConnectionsForTenant(tenantId: string): Array<{ connection: WSConnection; context: ConnectionContext }> {
		const connectionIds = this.tenantConnections.get(tenantId);
		if (!connectionIds) return [];

		return Array.from(connectionIds)
			.map((id) => ({
				connection: this.connections.get(id)!,
				context: this.contexts.get(id)!
			}))
			.filter((entry) => entry.connection && entry.context);
	}

	/**
	 * Get all connections for a specific user in a tenant
	 */
	getConnectionsForUser(tenantId: string, userId: string): Array<{ connection: WSConnection; context: ConnectionContext }> {
		const userKey = `${tenantId}:${userId}`;
		const connectionIds = this.userConnections.get(userKey);
		if (!connectionIds) return [];

		return Array.from(connectionIds)
			.map((id) => ({
				connection: this.connections.get(id)!,
				context: this.contexts.get(id)!
			}))
			.filter((entry) => entry.connection && entry.context);
	}

	/**
	 * Get all connections subscribed to a channel in a tenant
	 */
	getConnectionsForChannel(tenantId: string, channel: string): Array<{ connection: WSConnection; context: ConnectionContext }> {
		const channelKey = `${tenantId}:${channel}`;
		const connectionIds = this.channelSubscriptions.get(channelKey);
		if (!connectionIds) return [];

		return Array.from(connectionIds)
			.map((id) => ({
				connection: this.connections.get(id)!,
				context: this.contexts.get(id)!
			}))
			.filter((entry) => entry.connection && entry.context);
	}

	// ========================================================================
	// Statistics
	// ========================================================================

	/**
	 * Get total connection count
	 */
	get size(): number {
		return this.connections.size;
	}

	/**
	 * Get connection count for a tenant
	 */
	getTenantConnectionCount(tenantId: string): number {
		return this.tenantConnections.get(tenantId)?.size ?? 0;
	}

	/**
	 * Get all tenant IDs with active connections
	 */
	getActiveTenants(): string[] {
		return Array.from(this.tenantConnections.keys());
	}

	/**
	 * Get metrics for all connections
	 */
	getAllMetrics(): ConnectionMetrics[] {
		const metrics: ConnectionMetrics[] = [];

		for (const [connectionId, context] of this.contexts) {
			metrics.push({
				connectionId,
				tenantId: context.tenantId,
				userId: context.userId,
				connectedAt: context.connectedAt,
				lastMessageAt: context.connectedAt, // You'll update this in your implementation
				messagesReceived: 0, // You'll track this in your implementation
				messagesSent: 0,
				subscriptionCount: context.subscriptions.size
			});
		}

		return metrics;
	}

	// ========================================================================
	// Cleanup
	// ========================================================================

	/**
	 * Clear all connections (for shutdown)
	 */
	clear(): void {
		this.connections.clear();
		this.contexts.clear();
		this.tenantConnections.clear();
		this.userConnections.clear();
		this.channelSubscriptions.clear();
	}

	/**
	 * Iterate over all connections
	 */
	forEach(callback: (connection: WSConnection, context: ConnectionContext) => void): void {
		for (const [connectionId, connection] of this.connections) {
			const context = this.contexts.get(connectionId);
			if (context) {
				callback(connection, context);
			}
		}
	}
}
