import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';

    socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    socket.on('connect', () => {
      console.log('Socket.io connected:', socket?.id);
    });

    socket.on('disconnect', (reason) => {
      console.log('Socket.io disconnected:', reason);
    });

    socket.on('connect_error', (error) => {
      console.error('Socket.io connection error:', error);
    });
  }

  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

// Event listeners for dashboard updates
export interface DashboardUpdateEvent {
  type: 'agent' | 'job' | 'application' | 'metric';
  data: unknown;
}

export function onDashboardUpdate(callback: (event: DashboardUpdateEvent) => void): void {
  const s = getSocket();
  s.on('dashboard:update', callback);
}

export function offDashboardUpdate(callback: (event: DashboardUpdateEvent) => void): void {
  const s = getSocket();
  s.off('dashboard:update', callback);
}
