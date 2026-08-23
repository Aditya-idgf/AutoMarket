import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { AuthContext } from './AuthContext';
import { getUnreadCount } from '../api/messages';

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [socket, setSocket] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnread = async () => {
    try {
      const res = await getUnreadCount();
      if (res.success) setUnreadCount(res.data.count);
    } catch (err) {}
  };

  useEffect(() => {
    let newSocket;
    if (user) {
      newSocket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
        query: { userId: user.id || user._id }
      });

      setSocket(newSocket);
      fetchUnread();

      newSocket.on('connect', () => {
        console.log('Socket connected:', newSocket.id);
      });

      newSocket.on('newMessage', (msg) => {
        const userId = user.id || user._id;
        const senderId = typeof msg.sender === 'object' ? msg.sender._id : msg.sender;
        if (senderId !== userId) {
          setUnreadCount(prev => prev + 1);
        }
      });
    }

    return () => {
      if (newSocket) {
        newSocket.disconnect();
      }
    };
  }, [user]);

  return (
    <SocketContext.Provider value={{ socket, unreadCount, setUnreadCount, fetchUnread }}>
      {children}
    </SocketContext.Provider>
  );
};
