import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await api.get('/chat/history');
      setMessages(res.data);
    } catch (error) {
      console.error("Failed to fetch chat history", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsgContent = input;
    setInput('');
    

    
    try {
      setLoading(true);
      const res = await api.post('/chat/message', { message: userMsgContent });
      const { userMessage, botMessage } = res.data;
      setMessages(prev => [...prev, userMessage, botMessage]);
    } catch (error) {
      console.error("Failed to send message", error);
      // Ideally show error toast
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    if (!window.confirm("Are you sure you want to clear your chat history?")) return;
    try {
      setLoading(true);
      await api.delete('/chat/history');
      setMessages([]);
    } catch (error) {
      console.error("Failed to clear history", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '800px', height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}>
        
        {/* Chat Header */}
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--bg-tertiary)', backgroundColor: 'rgba(15, 23, 42, 0.5)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--accent-color)' }}>AI Assistant</h2>
          {messages.length > 0 && (
            <button onClick={handleClear} className="btn btn-secondary" style={{ padding: '5px 10px', fontSize: '0.8rem' }}>
              Clear Chat
            </button>
          )}
        </div>

        {/* Messages Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.length === 0 && !loading && (
             <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
               Start a conversation with the AI!
             </p>
          )}
          
          {messages.map((msg, index) => (
            <div 
              key={msg._id || index} 
              style={{ 
                alignSelf: msg.sender === 'User' ? 'flex-end' : 'flex-start',
                maxWidth: '70%',
              }}
            >
              <div style={{ 
                padding: '0.8rem 1.2rem', 
                borderRadius: '12px',
                borderBottomRightRadius: msg.sender === 'User' ? '2px' : '12px',
                borderBottomLeftRadius: msg.sender === 'Bot' ? '2px' : '12px',
                backgroundColor: msg.sender === 'User' ? 'var(--accent-color)' : 'var(--bg-tertiary)',
                color: 'white',
                lineHeight: '1.5'
              }}>
                {msg.message}
              </div>
              <div style={{ 
                fontSize: '0.7rem', 
                color: 'var(--text-secondary)', 
                marginTop: '4px', 
                textAlign: msg.sender === 'User' ? 'right' : 'left' 
              }}>
                {msg.sender === 'User' ? 'You' : 'AI Bot'}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid var(--bg-tertiary)', display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={loading}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? '...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
