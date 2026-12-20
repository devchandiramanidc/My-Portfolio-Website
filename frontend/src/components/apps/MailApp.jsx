import React, { useState, useEffect } from 'react';
import { Send, Inbox, CheckCircle2, Mail } from 'lucide-react';
import { sendContactMessage, fetchMessages } from '../../services/api';

export default function MailApp({ portfolio, darkMode, accentColor, onNotify }) {
  const [tab, setTab] = useState('compose'); // 'compose' | 'sent'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchMessages().then(setMessages);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const saved = await sendContactMessage({ name, email, subject, message });
      setStatus({ type: 'ok', text: 'Message saved to MongoDB and delivered!' });
      setMessages((prev) => [saved.data || { name, email, subject, message, created_at: new Date().toISOString() }, ...prev]);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      onNotify?.('Mail', 'Message sent', `Thanks ${name}! Your message was saved.`);
    } catch (err) {
      setStatus({ type: 'err', text: err.message });
    } finally {
      setSending(false);
    }
  };

  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const sidebarBg = darkMode ? 'bg-[#202020]' : 'bg-[#f3f3f3]';
  const inputBg = darkMode ? 'bg-[#141414] text-white' : 'bg-white text-gray-900';
  const mutedText = darkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className="h-full flex flex-col sm:flex-row text-sm">
      {/* Left Navigation Pane (Top tabs on mobile) */}
      <div className={`w-full sm:w-44 border-b sm:border-b-0 sm:border-r ${borderCls} ${sidebarBg} p-2 flex flex-row sm:flex-col items-center sm:items-stretch gap-1 shrink-0`}>
        <div className="hidden sm:block px-2.5 py-2 text-xs font-semibold text-sky-400 truncate">
          {portfolio?.email || 'Mail'}
        </div>
        <button
          type="button"
          onClick={() => setTab('compose')}
          style={tab === 'compose' ? { backgroundColor: `${accentColor || '#0078D7'}30` } : undefined}
          className="px-2.5 py-2 text-xs flex items-center gap-2 text-left cursor-pointer hover:bg-white/5"
        >
          <Send className="w-3.5 h-3.5" />
          <span>New Message</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('sent')}
          style={tab === 'sent' ? { backgroundColor: `${accentColor || '#0078D7'}30` } : undefined}
          className="px-2.5 py-2 text-xs flex items-center justify-between text-left cursor-pointer hover:bg-white/5"
        >
          <span className="flex items-center gap-2">
            <Inbox className="w-3.5 h-3.5" />
            <span>Inbox ({messages.length})</span>
          </span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {tab === 'compose' ? (
          <form onSubmit={handleSubmit} className="max-w-lg space-y-3">
            <h2 className="text-lg font-light mb-2">Contact {portfolio?.name || 'Me'}</h2>

            {status && (
              <div
                className={`p-2.5 text-xs flex items-center gap-2 border ${
                  status.type === 'ok'
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                    : 'bg-red-500/15 border-red-500/40 text-red-400'
                }`}
              >
                {status.type === 'ok' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{status.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={`block text-[11px] mb-1 ${mutedText}`}>Your Name</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
                />
              </div>
              <div>
                <label className={`block text-[11px] mb-1 ${mutedText}`}>Your Email</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-[11px] mb-1 ${mutedText}`}>Subject</label>
              <input
                required
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry / Collaboration"
                className={`w-full px-3 py-1.5 text-xs border ${borderCls} ${inputBg} outline-none`}
              />
            </div>

            <div>
              <label className={`block text-[11px] mb-1 ${mutedText}`}>Message</label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className={`w-full px-3 py-2 text-xs border ${borderCls} ${inputBg} outline-none resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              style={{ backgroundColor: accentColor || '#0078D7' }}
              className="px-5 py-2 text-xs text-white font-medium flex items-center gap-2 hover:brightness-110 disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{sending ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            <h2 className="text-lg font-light">Recent Messages (MongoDB)</h2>
            {messages.length === 0 ? (
              <div className={`text-xs ${mutedText} py-8 flex items-center gap-2`}>
                <Mail className="w-4 h-4" /> No messages yet. Send one from New Message!
              </div>
            ) : (
              messages.map((m, idx) => (
                <div key={m._id || idx} className={`p-3.5 border ${borderCls} ${darkMode ? 'bg-[#252528]' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-xs">{m.subject}</span>
                    <span className={`text-[11px] ${mutedText}`}>
                      {m.created_at ? new Date(m.created_at).toLocaleString() : 'Just now'}
                    </span>
                  </div>
                  <div className="text-[11px] text-sky-400 mt-0.5">
                    From: {m.name} ({m.email})
                  </div>
                  <p className={`text-xs mt-2 ${mutedText}`}>{m.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
