import React, { useState } from 'react';
import { Send, CheckCircle2, Mail, ExternalLink } from 'lucide-react';
import { sendContactMessage } from '../../services/api';

export default function MailApp({ portfolio, darkMode, accentColor, onNotify }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [sentInSession, setSentInSession] = useState([]);

  const targetEmail = portfolio?.email || 'devchandiramani.dc@gmail.com';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const saved = await sendContactMessage({ name, email, subject, message });
      setStatus({
        type: 'ok',
        text: `Message sent to ${portfolio?.name || 'Dev Chandiramani'}!`,
      });
      setSentInSession((prev) => [
        saved.data || { name, email, subject, message, created_at: new Date().toISOString() },
        ...prev,
      ]);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      onNotify?.('Mail', 'Message sent', `Thanks ${name}! Your message has been delivered.`);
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
      {/* Left Navigation Pane */}
      <div className={`w-full sm:w-52 border-b sm:border-b-0 sm:border-r ${borderCls} ${sidebarBg} p-3 flex flex-row sm:flex-col items-center sm:items-stretch justify-between sm:justify-start gap-2 shrink-0`}>
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 truncate">
          <Mail className="w-4 h-4 shrink-0" />
          <span className="truncate">{targetEmail}</span>
        </div>

        <div className="hidden sm:block mt-2 space-y-1">
          <div
            style={{ backgroundColor: `${accentColor || '#0078D7'}30` }}
            className="px-2.5 py-2 text-xs flex items-center gap-2 font-medium"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Mail</span>
          </div>
        </div>

        <a
          href={`mailto:${targetEmail}`}
          className={`sm:mt-auto px-2.5 py-1.5 text-[11px] border ${borderCls} flex items-center justify-center gap-1.5 hover:bg-white/10`}
        >
          <ExternalLink className="w-3 h-3" />
          <span>Open Email App</span>
        </a>
      </div>

      {/* Main Compose Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        <form onSubmit={handleSubmit} className="max-w-lg space-y-3">
          <div>
            <h2 className="text-lg font-light">Send Mail to {portfolio?.name || 'Dev Chandiramani'}</h2>
            <p className={`text-xs mt-0.5 ${mutedText}`}>
              To: <span className="text-sky-400">{targetEmail}</span>
            </p>
          </div>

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
            <span>{sending ? 'Sending...' : 'Send Mail'}</span>
          </button>
        </form>

        {sentInSession.length > 0 && (
          <div className="max-w-lg space-y-2 pt-2 border-t border-white/10">
            <div className={`text-xs font-semibold ${mutedText}`}>Sent by you</div>
            {sentInSession.map((m, idx) => (
              <div key={idx} className={`p-3 border ${borderCls} ${darkMode ? 'bg-[#252528]' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold">{m.subject}</span>
                  <span className={`text-[11px] ${mutedText}`}>Sent</span>
                </div>
                <p className={`text-xs mt-1 ${mutedText}`}>{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
