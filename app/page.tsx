'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

export default function Home() {
  const { messages, sendMessage, status, stop, error } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });
  const [input, setInput] = useState('');
  const [showJumpButton, setShowJumpButton] = useState(false);
  const scrollArea = useRef<HTMLDivElement>(null);
  const pinnedToBottom = useRef(true);
  const isBusy = status === 'submitted' || status === 'streaming';
  const lastMessage = messages.at(-1);
  const hasFirstToken =
    lastMessage?.role === 'assistant' &&
    lastMessage.parts.some(part => part.type === 'text' && part.text.length > 0);

  useEffect(() => {
    const area = scrollArea.current;
    if (area && pinnedToBottom.current) {
      area.scrollTop = area.scrollHeight;
    }
  }, [messages, status]);

  function handleScroll() {
    const area = scrollArea.current;
    if (!area) return;
    const atBottom = area.scrollHeight - area.scrollTop - area.clientHeight < 56;
    pinnedToBottom.current = atBottom;
    setShowJumpButton(!atBottom);
  }

  function jumpToLatest() {
    const area = scrollArea.current;
    if (!area) return;
    pinnedToBottom.current = true;
    setShowJumpButton(false);
    area.scrollTo({ top: area.scrollHeight, behavior: 'smooth' });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || status !== 'ready') return;
    sendMessage({ text });
    setInput('');
  }

  return (
    <main className="page-shell">
      <section className="chat-card" aria-label="AI discovery chat">
        <header className="chat-header">
          <div className="brand-mark" aria-hidden="true">D</div>
          <div>
            <p className="eyebrow">PRODUCT DISCOVERY</p>
            <h1>Let&apos;s find your next step</h1>
          </div>
          <span className="online-indicator"><i /> AI assistant</span>
        </header>

        <div className="conversation-wrap">
          <div
            className="conversation"
            ref={scrollArea}
            onScroll={handleScroll}
            aria-live="polite"
            aria-label="Conversation"
          >
            {messages.length === 0 && (
              <div className="welcome">
                <span className="welcome-icon" aria-hidden="true">✦</span>
                <h2>What are you working toward?</h2>
                <p>Share a little about your goal. I&apos;ll ask a few questions and help you find a clear next step.</p>
                <button className="suggestion" type="button" onClick={() => setInput('I want to improve my customer onboarding.')}>
                  “I want to improve my customer onboarding.”
                </button>
              </div>
            )}

            {messages.map(message => (
              <article className={`message message-${message.role}`} key={message.id}>
                {message.role === 'assistant' && <span className="assistant-avatar" aria-hidden="true">✦</span>}
                <div className="message-bubble">
                  {message.parts.map((part, index) =>
                    part.type === 'text' ? <span className="message-text" key={index}>{part.text}</span> : null,
                  )}
                </div>
              </article>
            ))}

            {isBusy && !hasFirstToken && (
              <div className="message message-assistant">
                <span className="assistant-avatar" aria-hidden="true">✦</span>
                <div className="message-bubble thinking" aria-label="Assistant is thinking">
                  <i /><i /><i />
                </div>
              </div>
            )}
          </div>
          {showJumpButton && (
            <button className="jump-button" onClick={jumpToLatest} type="button">
              ↓ Jump to latest
            </button>
          )}
        </div>

        {error && <p className="error-message" role="alert">Something went wrong. Check your connection and try again.</p>}

        <footer className="composer-wrap">
          <form className="composer" onSubmit={handleSubmit}>
            <textarea
              aria-label="Your message"
              placeholder="Tell me what you're hoping to achieve…"
              value={input}
              onChange={event => setInput(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              rows={1}
              disabled={status !== 'ready'}
            />
            {isBusy ? (
              <button className="send-button stop-button" type="button" onClick={() => stop()} aria-label="Stop response">
                <span className="stop-square" />
              </button>
            ) : (
              <button className="send-button" type="submit" disabled={!input.trim() || status !== 'ready'} aria-label="Send message">
                <span aria-hidden="true">↑</span>
              </button>
            )}
          </form>
          <p className="composer-hint">Enter to send · Shift + Enter for a new line</p>
        </footer>
      </section>
      <p className="page-note">A thoughtful conversation, one question at a time.</p>
    </main>
  );
}
