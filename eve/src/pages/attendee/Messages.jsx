import { useState, useRef, useEffect } from 'react';
import { Search, Send, MessageSquare } from 'lucide-react';
import { useAttendee } from '../../context/AttendeeContext';
import './AttendeeShared.css';

export function AtMessages() {
  const { messages, sendMessage, fetchConversationMessages } = useAttendee();
  const [activeId, setActiveId] = useState(messages[0]?.id || null);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const activeConv = messages.find(m => m.id === activeId);

  useEffect(() => {
    if (activeId && fetchConversationMessages) {
      fetchConversationMessages(activeId);
    }
  }, [activeId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeId) return;
    sendMessage(activeId, inputText.trim());
    setInputText('');
  };

  return (
    <div className="at-page" style={{ height: 'calc(100vh - 120px)' }}>
      <div className="at-page-header">
        <div>
          <h1 className="at-page-title">Messages</h1>
          <p className="at-page-subtitle">Chat with exhibitors, organizers, and support</p>
        </div>
      </div>

      <div className="at-card" style={{ display: 'flex', padding: 0, height: '100%', overflow: 'hidden' }}>
        {/* Sidebar */}
        <div style={{ width: '300px', borderRight: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', background: 'var(--color-bg-input)' }}>
          <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
            <div className="at-search-wrap"><Search size={14} className="at-search-icon"/><input type="text" placeholder="Search chats..." style={{ padding: 'var(--space-2) var(--space-4) var(--space-2) var(--space-8)' }}/></div>
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {messages.map(conv => (
              <div key={conv.id} onClick={() => setActiveId(conv.id)} style={{ padding: 'var(--space-4)', display: 'flex', gap: 'var(--space-3)', cursor: 'pointer', borderBottom: '1px solid var(--color-border)', background: activeId === conv.id ? 'rgba(124,58,237,0.05)' : 'transparent', transition: 'background 0.15s' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{conv.avatar}</div>
                  {conv.unread && <div style={{ position: 'absolute', top: 0, right: 0, width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-error)' }}/>}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <p style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{conv.contact}</p>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>{new Date(conv.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: conv.unread ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: conv.unread ? 600 : 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '2px' }}>{conv.lastMessage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
          {activeConv ? (
            <>
              {/* Chat Header */}
              <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(124,58,237,0.15)', color: '#A78BFA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{activeConv.avatar}</div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{activeConv.contact}</h3>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{activeConv.contactRole}</p>
                </div>
              </div>

              {/* Messages Container */}
              <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {activeConv.messages.map(m => {
                  const isMe = m.from === 'me';
                  return (
                    <div key={m.id} style={{ display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start' }}>
                      <div style={{ maxWidth: '70%', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-2xl)', background: isMe ? 'linear-gradient(135deg, #7C3AED, #4F46E5)' : 'var(--color-bg-input)', color: isMe ? '#fff' : 'var(--color-text-primary)', fontSize: 'var(--text-sm)', borderBottomRightRadius: isMe ? '4px' : 'var(--radius-2xl)', borderBottomLeftRadius: isMe ? 'var(--radius-2xl)' : '4px' }}>
                        {m.text}
                      </div>
                      <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '4px' }}>{new Date(m.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div style={{ padding: 'var(--space-4) var(--space-6)', borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-input)' }}>
                <form onSubmit={handleSend} style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <input type="text" placeholder="Type a message..." value={inputText} onChange={e => setInputText(e.target.value)} style={{ flex: 1, background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', padding: 'var(--space-3) var(--space-5)', color: 'var(--color-text-primary)', outline: 'none', fontSize: 'var(--text-sm)' }} />
                  <button type="submit" disabled={!inputText.trim()} style={{ width: '44px', height: '44px', borderRadius: '50%', background: inputText.trim() ? '#7C3AED' : 'var(--color-bg)', border: inputText.trim() ? 'none' : '1px solid var(--color-border)', color: inputText.trim() ? '#fff' : 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: inputText.trim() ? 'pointer' : 'not-allowed', transition: 'all 0.15s' }}>
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="at-empty-state" style={{ height: '100%', border: 'none' }}>
              <div className="at-empty-icon"><MessageSquare size={32}/></div>
              <h3>No Conversation Selected</h3>
              <p>Select a conversation from the left to start messaging.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
