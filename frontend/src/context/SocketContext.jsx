import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import useAuthStore from '../store/authStore';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const user = useAuthStore((state) => state.user);
  const reconnectTimeoutRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    
    if (user) {
      const socketURL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
      
      const newSocket = io(socketURL, {
        transports: ['websocket', 'polling'],
        timeout: 20000,
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
        maxReconnectionAttempts: 5
      });

      newSocket.on('connect', () => {
        if (mountedRef.current) {
          console.log('Socket connected');
          setIsConnected(true);
          if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
            reconnectTimeoutRef.current = null;
          }
        }
      });

      newSocket.on('disconnect', (reason) => {
        if (mountedRef.current) {
          console.log('Socket disconnected:', reason);
          setIsConnected(false);
        }
      });

      newSocket.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
        if (mountedRef.current) {
          setIsConnected(false);
        }
      });

      newSocket.on('reconnect', (attemptNumber) => {
        if (mountedRef.current) {
          console.log('Socket reconnected after', attemptNumber, 'attempts');
          setIsConnected(true);
        }
      });

      newSocket.on('reconnect_failed', () => {
        console.error('Socket reconnection failed');
        if (mountedRef.current) {
          setIsConnected(false);
        }
      });

      setSocket(newSocket);

      return () => {
        mountedRef.current = false;
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
        }
        newSocket.removeAllListeners();
        newSocket.close();
      };
    } else {
      if (socket) {
        socket.removeAllListeners();
        socket.close();
        setSocket(null);
        setIsConnected(false);
      }
    }

    return () => {
      mountedRef.current = false;
    };
  }, [user]);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};
