export class WebSocketClient {
    constructor(options) {
        this.ws = null;
        this.reconnectAttempts = 0;
        this.status = 'disconnected';
        this.url = options.url;
        this.reconnectInterval = options.reconnectInterval ?? 3000;
        this.maxReconnectAttempts = options.maxReconnectAttempts ?? 10;
        this.handlers = {
            onEvent: options.onEvent,
            onStatusChange: options.onStatusChange,
            onError: options.onError,
        };
    }
    connect() {
        if (this.ws?.readyState === WebSocket.OPEN) {
            return;
        }
        this.setStatus('connecting');
        try {
            this.ws = new WebSocket(this.url);
            this.ws.onopen = () => {
                console.log('WebSocket connected');
                this.reconnectAttempts = 0;
                this.setStatus('connected');
            };
            this.ws.onmessage = (event) => {
                try {
                    const message = JSON.parse(event.data);
                    this.handleMessage(message);
                }
                catch (error) {
                    console.error('Failed to parse WebSocket message:', error);
                }
            };
            this.ws.onerror = (error) => {
                console.error('WebSocket error:', error);
                this.setStatus('error');
                this.handlers.onError?.(new Error('WebSocket error'));
            };
            this.ws.onclose = () => {
                console.log('WebSocket closed');
                this.ws = null;
                if (this.status !== 'disconnected') {
                    this.attemptReconnect();
                }
            };
        }
        catch (error) {
            console.error('Failed to create WebSocket:', error);
            this.setStatus('error');
            this.handlers.onError?.(error);
        }
    }
    disconnect() {
        this.setStatus('disconnected');
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = undefined;
        }
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }
    subscribe(sessionId) {
        this.send({
            type: 'control',
            data: { action: 'subscribe', sessionId },
        });
    }
    unsubscribe() {
        this.send({
            type: 'control',
            data: { action: 'unsubscribe' },
        });
    }
    send(message) {
        if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(message));
        }
        else {
            console.warn('WebSocket not open, message not sent:', message);
        }
    }
    handleMessage(message) {
        switch (message.type) {
            case 'event':
                this.handlers.onEvent?.(message.data);
                break;
            case 'control':
                console.log('Control message:', message.data);
                break;
            case 'error':
                console.error('Server error:', message.data);
                this.handlers.onError?.(new Error(message.data.message));
                break;
            case 'heartbeat':
                // Respond to heartbeat
                this.send({ type: 'heartbeat', data: { ts: Date.now() } });
                break;
        }
    }
    attemptReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            console.error('Max reconnection attempts reached');
            this.setStatus('error');
            this.handlers.onError?.(new Error('Max reconnection attempts reached'));
            return;
        }
        this.reconnectAttempts++;
        this.setStatus('reconnecting');
        const delay = Math.min(this.reconnectInterval * Math.pow(1.5, this.reconnectAttempts - 1), 30000);
        console.log(`Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        this.reconnectTimer = window.setTimeout(() => {
            this.connect();
        }, delay);
    }
    setStatus(status) {
        if (this.status !== status) {
            this.status = status;
            this.handlers.onStatusChange?.(status);
        }
    }
    getStatus() {
        return this.status;
    }
}
