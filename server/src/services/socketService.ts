import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';

let ioServer: SocketIOServer | null = null;

export const initSocketIO = (httpServer: HTTPServer) => {
  ioServer = new SocketIOServer(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    },
  });

  ioServer.on('connection', (socket) => {
    console.log(`⚡ [Socket.io] Client connected: ${socket.id}`);

    socket.on('join:room', (room: string) => {
      socket.join(room);
      console.log(`⚡ [Socket.io] Client ${socket.id} joined room: ${room}`);
    });

    socket.on('disconnect', () => {
      console.log(`⚡ [Socket.io] Client disconnected: ${socket.id}`);
    });
  });

  return ioServer;
};

export const broadcastEvent = (event: string, payload: any) => {
  if (ioServer) {
    ioServer.emit(event, payload);
    console.log(`📡 [Socket Broadcast] Event: '${event}'`);
  }
};
