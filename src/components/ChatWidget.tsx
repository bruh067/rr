import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Loader2, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { BrandMark } from '../design-system/components';
import type { DrawerTopic } from './Navbar';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ChatWidgetProps {
  onOpenDrawer: (topic: DrawerTopic) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const SUGGESTED_PROMPTS = [
  'What services does RACKROOT offer?',
  'How do you approach cybersecurity?',
  'Walk me through your delivery process.',
  'Which industries do you support?',
];

export function ChatWidget({ onOpenDrawer, open: controlledOpen, onOpenChange }: ChatWidgetProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(open) : next;
    if (onOpenChange) {
      onOpenChange(resolved);
    } else {
      setInternalOpen(resolved);
    }
  };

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
          className="w-[calc(100vw-1.75rem)] sm:w-[384px] h-[min(496px,68dvh)] sm:h-[496px] max-h-[calc(100dvh-7.5rem)] sm:max-h-[calc(100dvh-10rem)] rounded-[14px] fluent-acrylic-strong flex flex-col overflow-hidden hero-card-enter"
        >
          {/* Cobalt Brand Header — smooth, zero grids */}
          <div className="px-4 sm:px-5 py-3.5 sm:py-4 bg-brand-600 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-[8px] bg-white flex items-center justify-center shrink-0">
                <BrandMark size={20} />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-[14.5px] font-semibold text-white truncate">
                  RACKROOT Assistant
                </h2>
                <p className="text-[11.5px] text-white/80 truncate">
                  Solutions, delivery &amp; enquiries
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-8 h-8 flex items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                  aria-label="Start a new chat"
                  title="New chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 sm:py-5 space-y-4 acrylic-scroll">
            {messages.length === 0 ? (
              <div className="space-y-5">
                <p className="text-[14px] leading-[1.6] text-ink-900">
                  Ask anything about our IT infrastructure, cloud engineering, cybersecurity, IoT
                  systems, or how engagements run.
                </p>
                <div>
                  <p className="text-[11.5px] font-mono text-ink-500 mb-2">Suggested prompts</p>
                  <div className="divide-y divide-ink-900/10 border-t border-b border-ink-900/10">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="w-full py-3 flex items-center justify-between gap-3 text-left text-[13px] font-medium text-ink-900 hover:text-brand-700 transition-colors cursor-pointer group"
                      >
                        <span>{prompt}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-ink-400 group-hover:text-brand-600 shrink-0 transition-colors"
                          aria-hidden="true"
                        />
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
                    className={
                      m.role === 'user'
                        ? 'max-w-[84%] px-3.5 py-2.5 rounded-[10px] bg-brand-600 text-white text-[13.5px] leading-[1.55] whitespace-pre-wrap'
                        : 'max-w-[92%] py-1 text-ink-900 text-[13.5px] leading-[1.6] whitespace-pre-wrap border-b border-ink-900/10 pb-3'
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="inline-flex items-center gap-2 text-[13px] text-ink-600 py-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-600" aria-hidden="true" />
                <span>Thinking…</span>
              </div>
            )}

            {error && (
              <div className="p-3 bg-danger-50/90 border border-danger-600/20 rounded-[8px] text-[12.5px] text-danger-600 space-y-1.5">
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
            className="px-4 py-3 border-t border-ink-900/10 bg-white/45 flex items-center gap-2.5 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our solutions..."
              maxLength={600}
              disabled={loading}
              className="flex-1 h-9 px-1 text-[16px] sm:text-[13.5px] text-ink-950 bg-transparent border-0 border-b border-ink-900/20 placeholder:text-ink-500 focus:outline-none focus:border-brand-600 disabled:opacity-60 transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="h-9 w-9 flex items-center justify-center bg-brand-600 text-white rounded-full hover:bg-brand-700 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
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
        className="w-[156px] sm:w-[164px] h-10 sm:h-11 px-3.5 sm:px-4 inline-flex items-center justify-center gap-2 text-ink-950 rounded-full fluent-acrylic-dark hover:bg-white transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
      >
        {open ? (
          <>
            <X className="w-[17px] h-[17px] text-brand-600 shrink-0" aria-hidden="true" />
            <span className="text-[13.5px] font-semibold">Close chat</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-[17px] h-[17px] text-brand-600 shrink-0" aria-hidden="true" />
            <span className="text-[13.5px] font-semibold">Chat with us</span>
          </>
        )}
      </button>
    </div>
  );
}
