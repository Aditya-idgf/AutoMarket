import React, { useEffect, useState, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { SocketContext } from '../context/SocketContext';
import { getConversations, getMessages, sendMessage } from '../api/messages';
import Spinner from '../components/common/Spinner';
import { MessageCircle, Send, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Messages = () => {
  const { user } = useContext(AuthContext);
  const { socket, fetchUnread } = useContext(SocketContext);
  
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [activeConvDetails, setActiveConvDetails] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  
  const messagesEndRef = useRef(null);

  // Fetch conversations on load
  useEffect(() => {
    const fetchConvs = async () => {
      try {
        const res = await getConversations();
        if (res.success) {
          setConversations(res.data);
        }
      } catch (err) {
        console.error('Failed to load conversations', err);
      } finally {
        setLoading(false);
      }
    };
    fetchConvs();
  }, []);

  // Fetch messages when active conversation changes
  useEffect(() => {
    if (!activeConvId) return;

    const fetchMsgs = async () => {
      try {
        const res = await getMessages(activeConvId);
        if (res.success) {
          setMessages(res.data.messages);
          setActiveConvDetails(res.data.conversation);
          scrollToBottom();
          fetchUnread();
        }
      } catch (err) {
        console.error('Failed to load messages', err);
      }
    };
    fetchMsgs();
  }, [activeConvId]);

  // Handle incoming socket messages
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (msg) => {
      // If the message is for the currently open conversation, append it
      if (activeConvId === msg.conversationId) {
        setMessages(prev => {
          // prevent duplicate if we already appended optimistically
          if (prev.some(m => m._id === msg._id)) return prev;
          return [...prev, msg];
        });
        scrollToBottom();
        // Since we are reading it right away, sync unread count to decrement what socket context just incremented
        setTimeout(() => fetchUnread(), 500);
      }
      
      // Always update the conversation list with the latest message preview
      setConversations(prev => {
        const idx = prev.findIndex(c => c._id === msg.conversationId);
        if (idx === -1) return prev; // If new conversation, we might need to refetch conversations entirely in a robust app
        
        const updated = [...prev];
        updated[idx] = { 
          ...updated[idx], 
          lastMessage: msg.content, 
          lastMessageAt: msg.createdAt 
        };
        // Sort updated array so the latest is on top
        return updated.sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt));
      });
    };

    socket.on('newMessage', handleNewMessage);
    return () => {
      socket.off('newMessage', handleNewMessage);
    };
  }, [socket, activeConvId]);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !activeConvId) return;

    const content = text;
    setText(''); // optimistic clear

    try {
      // Receiver is the OTHER participant
      const receiver = activeConvDetails.participants.find(p => p !== user.id && p !== user._id);
      
      const res = await sendMessage({
        conversationId: activeConvId,
        content
      });
      
      if (res.success) {
        const newMsg = res.data;
        // Append optimistically
        setMessages(prev => {
          if (prev.some(m => m._id === newMsg._id)) return prev;
          return [...prev, newMsg];
        });
        scrollToBottom();
        
        // Update conversation list preview
        setConversations(prev => {
          const updated = [...prev];
          const idx = updated.findIndex(c => c._id === activeConvId);
          if (idx !== -1) {
            updated[idx].lastMessage = content;
            updated[idx].lastMessageAt = newMsg.createdAt;
            return updated.sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt));
          }
          return prev;
        });
      }
    } catch (err) {
      console.error('Failed to send message', err);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', height: 'calc(100vh - 150px)', minHeight: '600px' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '1.5rem' }}>Messages</h1>
      
      <div style={{ 
        display: 'flex', background: '#fff', borderRadius: '12px', 
        border: '1px solid var(--color-border)', height: 'calc(100% - 3rem)', overflow: 'hidden'
      }}>
        {/* Left Panel: Conversations */}
        <div style={{ 
          width: '350px', borderRight: '1px solid var(--color-border)', 
          display: 'flex', flexDirection: 'column', background: '#fcfcfc'
        }}>
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--color-border)', fontWeight: 600 }}>
            Recent Conversations
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {conversations.length === 0 ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                No conversations yet.
              </div>
            ) : (
              conversations.map(conv => {
                // Get the other participant's details
                const otherParticipant = conv.participants.find(p => p._id !== user.id && p._id !== user._id) || conv.participants[0];
                const isActive = activeConvId === conv._id;
                
                return (
                  <div 
                    key={conv._id}
                    onClick={() => setActiveConvId(conv._id)}
                    style={{
                      padding: '1rem', borderBottom: '1px solid var(--color-border)', cursor: 'pointer',
                      background: isActive ? '#f0f7ff' : 'transparent',
                      borderLeft: isActive ? '3px solid var(--color-primary)' : '3px solid transparent',
                      transition: 'background 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 600 }}>{otherParticipant.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        {new Date(conv.lastMessageAt).toLocaleDateString()}
                      </span>
                    </div>
                    {conv.listing && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', marginBottom: '0.25rem', fontWeight: 500 }}>
                        Regarding: {conv.listing.brand} {conv.listing.model}
                      </div>
                    )}
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {conv.lastMessage || 'No messages yet'}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Panel: Active Chat */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {!activeConvId ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              <MessageCircle size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
              <p>Select a conversation to start messaging</p>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div style={{ padding: '1rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', background: 'var(--color-bg-secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>
                      {conversations.find(c => c._id === activeConvId)?.participants.find(p => p._id !== user.id && p._id !== user._id)?.name}
                    </div>
                  </div>
                </div>
                {activeConvDetails && activeConvDetails.listing && (
                  <Link to="/listings" style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textDecoration: 'none', background: 'var(--color-bg-secondary)', padding: '0.25rem 0.75rem', borderRadius: '4px' }}>
                    View Car Listing
                  </Link>
                )}
              </div>

              {/* Messages Area */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', background: '#fafafa', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {messages.map((msg, i) => {
                  const isMe = msg.sender === user.id || msg.sender === user._id || (msg.sender._id && (msg.sender._id === user.id || msg.sender._id === user._id));
                  return (
                    <div key={msg._id || i} style={{ 
                      alignSelf: isMe ? 'flex-end' : 'flex-start',
                      maxWidth: '70%',
                      background: isMe ? 'var(--color-primary)' : '#fff',
                      color: isMe ? '#fff' : 'var(--color-text-main)',
                      padding: '0.75rem 1rem',
                      borderRadius: '12px',
                      borderBottomRightRadius: isMe ? '2px' : '12px',
                      borderBottomLeftRadius: isMe ? '12px' : '2px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                      border: isMe ? 'none' : '1px solid var(--color-border)'
                    }}>
                      <div style={{ lineHeight: '1.4' }}>{msg.content}</div>
                      <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', opacity: 0.7, textAlign: 'right' }}>
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border)', background: '#fff' }}>
                <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Type a message..." 
                    value={text}
                    onChange={e => setText(e.target.value)}
                    style={{ flex: 1, margin: 0, borderRadius: '24px', paddingLeft: '1.25rem' }}
                  />
                  <button type="submit" className="btn btn-primary" style={{ borderRadius: '50%', width: '42px', height: '42px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }} disabled={!text.trim()}>
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
