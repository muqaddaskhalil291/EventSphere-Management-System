import { useState, useEffect } from 'react';
import { Send, User, MessageSquare, Search } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { Button } from '../../components/Button';
import './ExhibitorShared.css';

export function ExMessages() {
  const { messages, sendMessage, fetchConversationMessages } = useExhibitor();
  const [activeConvId, setActiveConvId] = useState(messages[0]?.id || 'conv_1');
  const [text, setText] = useState('');

  const activeConv = messages.find(c => c.id === activeConvId) || messages[0];

  useEffect(() => {
    if (activeConvId && fetchConversationMessages) {
      fetchConversationMessages(activeConvId);
    }
  }, [activeConvId]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(activeConvId, text);
    setText('');
  };

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Messages & Support</h1>
          <p className="ex-page-subtitle">Direct communication channel with Event Organizers and Support Team</p>
        </div>
      </div>

      <div className="ex-card" style={{ padding: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '300px 1fr', minHeight: '540px' }}>
        {/* Conversation List */}
        <div style={{ borderRight: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.01)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>Conversations</h3>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {messages.map(conv => {
              const isActive = conv.id === activeConvId;
              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  style={{
                    padding: 'var(--space-4)',
                    borderBottom: '1px solid var(--color-border)',
                    background: isActive ? 'rgba(6,182,212,0.08)' : 'transparent',
                    borderLeft: isActive ? '3px solid var(--color-accent)' : '3px solid transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    gap: 'var(--space-3)',
                    alignItems: 'flex-start'
                  }}
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#fff', fontWeight: 700, fontSize: 'var(--text-xs)', flexShrink: 0 }}>
                    {conv.avatar}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {conv.contact}
                      </span>
                    </div>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>{conv.contactRole}</span>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '2px' }}>
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ display: 'flex', flexDirection: 'column', background: 'var(--color-bg-card)' }}>
          {activeConv ? (
            <>
              {/* Header */}
              <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#fff', fontWeight: 700, fontSize: 'var(--text-xs)' }}>
                  {activeConv.avatar}
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{activeConv.contact}</h3>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)' }}>{activeConv.contactRole}</span>
                </div>
              </div>

              {/* Messages Body */}
              <div style={{ flex: 1, padding: 'var(--space-6)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {activeConv.messages.map(msg => {
                  const isMe = msg.from === 'me';
                  return (
                    <div
                      key={msg.id}
                      style={{
                        alignSelf: isMe ? 'flex-end' : 'flex-start',
                        maxWidth: '75%',
                        background: isMe ? 'var(--gradient-primary)' : 'var(--color-bg-input)',
                        color: isMe ? '#fff' : 'var(--color-text-primary)',
                        padding: 'var(--space-3) var(--space-4)',
                        borderRadius: 'var(--radius-xl)',
                        borderBottomRightRadius: isMe ? '2px' : 'var(--radius-xl)',
                        borderBottomLeftRadius: !isMe ? '2px' : 'var(--radius-xl)',
                        fontSize: 'var(--text-sm)',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <p>{msg.text}</p>
                      <span style={{ fontSize: '10px', opacity: 0.7, marginTop: '4px', display: 'block', textAlign: 'right' }}>
                        {new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Input Footer */}
              <form onSubmit={handleSend} style={{ padding: 'var(--space-4) var(--space-6)', borderTop: '1px solid var(--color-border)', display: 'flex', gap: 'var(--space-3)' }}>
                <input
                  type="text"
                  className="ex-form-input"
                  style={{ flex: 1 }}
                  placeholder="Type your message to organizer..."
                  value={text}
                  onChange={e => setText(e.target.value)}
                />
                <Button type="submit" variant="primary"><Send size={16}/></Button>
              </form>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--color-text-muted)' }}>
              Select a conversation to begin chat.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
