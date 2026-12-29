import { useEffect, useRef, useState } from 'react';
import { Loader2, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { BrandMark } from '../design-system/components';
import type { DrawerTopic } from './Navbar';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ChatWidgetProps {
  onOpenDrawer: (topic: DrawerTopic) => void;
}

const SUGGESTED_PROMPTS = [
  'What services does RACKROOT offer?',
  'How do you approach cybersecurity?',
  'Walk me through your delivery process.',
  'Which industries do you support?',
];

export function ChatWidget({ onOpenDrawer }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, error]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setError(data.error || 'Unable to reach the assistant right now. Please try again.');
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch {
      setError('Connection issue. Please check your network and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([]);
    setError(null);
    setInput('');
    inputRef.current?.focus();
  };

  return (
    <div className="pointer-events-auto flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label="RACKROOT Assistant"
          className="w-[calc(100vw-2rem)] sm:w-[376px] h-[476px] max-h-[calc(100vh-11rem)] rounded-[12px] fluent-acrylic flex flex-col overflow-hidden hero-card-enter"
        >
          {/* Header */}
          <div className="h-[2px] w-full rackroot-brand-rule shrink-0 opacity-90" aria-hidden="true" />
          <div className="px-4 py-3.5 border-b border-ink-900/10 flex items-center justify-between gap-3 bg-white/45 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandMark size={24} />
              <div className="min-w-0">
                <h2 className="font-display text-[14px] font-semibold text-ink-950 truncate">
                  RACKROOT Assistant
                </h2>
                <p className="text-[11.5px] text-ink-700 truncate">
                  Solutions, delivery &amp; enquiries
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-8 h-8 flex items-center justify-center rounded-[6px] text-ink-700 hover:bg-white/65 hover:text-ink-950 transition-colors cursor-pointer"
                  aria-label="Start a new chat"
                  title="New chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-[6px] text-ink-700 hover:bg-white/65 hover:text-ink-950 transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 acrylic-scroll">
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="p-3.5 bg-white/65 border border-white/75 rounded-[8px] fluent-shadow-xs">
                  <p className="text-[13.5px] leading-[1.55] text-ink-900">
                    Welcome to RACKROOT. Ask anything about our IT infrastructure, cloud,
                    cybersecurity, IoT capabilities, or how we work together.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11.5px] font-semibold text-ink-700 px-0.5">Quick questions</p>
                  <div className="flex flex-col gap-1.5">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="text-left px-3.5 py-2.5 bg-white/60 border border-white/75 rounded-[8px] text-[13px] font-medium text-ink-900 hover:bg-white/90 hover:border-brand-400/60 hover:text-brand-700 transition-colors cursor-pointer fluent-shadow-xs"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-[10px] text-[13.5px] leading-[1.55] whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-brand-600/95 text-white border border-brand-500/40 fluent-shadow-xs'
                        : 'bg-white/75 border border-white/80 text-ink-900 fluent-shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-white/75 border border-white/80 rounded-[10px] text-[13px] text-ink-700 fluent-shadow-xs">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-600" aria-hidden="true" />
                  <span>Thinking…</span>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 bg-danger-50/90 border border-danger-600/25 rounded-[8px] text-[12.5px] text-danger-600 space-y-2">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenDrawer({ kind: 'contact' });
                  }}
                  className="font-semibold underline underline-offset-2 cursor-pointer"
                >
                  Open Contact Us instead
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-ink-900/10 bg-white/50 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our solutions..."
              maxLength={600}
              disabled={loading}
              className="flex-1 h-9 px-3 text-[13.5px] text-ink-950 bg-white/75 border border-ink-900/12 rounded-[6px] placeholder:text-ink-500 focus:outline-none focus:bg-white focus:border-brand-600 disabled:opacity-60 transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="h-9 w-9 flex items-center justify-center bg-brand-600/95 text-white rounded-[6px] hover:bg-brand-700 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Chatbot Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close RACKROOT Assistant' : 'Open RACKROOT Assistant'}
        className="h-12 px-4.5 inline-flex items-center gap-2.5 text-white rounded-full fluent-acrylic-dark hover:bg-brand-700/85 active:bg-brand-800/90 transition-colors duration-150 cursor-pointer whitespace-nowrap"
      >
        {open ? (
          <>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-[13.5px] font-semibold">Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
            <span className="text-[13.5px] font-semibold">Chat with us</span>
          </>
        )}
      </button>
    </div>
  );
}
