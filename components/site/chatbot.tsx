'use client'

// Floating AI assistant. A bottom-right button opens a glass chat window with
// a friendly greeting. Replies are generated locally from a small set of
// intent-matched responses so the demo works with no backend or API key.
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'
import { onOpenChat } from './chat-events'

interface Message {
  id: number
  from: 'bot' | 'user'
  text: string
}

const GREETING =
  "Hi, I'm your Serene Mind AI Assistant. How can I help you today?"

// Very small intent matcher for a believable, self-contained demo.
function generateReply(input: string): string {
  const text = input.toLowerCase()
  if (/(book|appointment|session|schedule)/.test(text))
    return 'Wonderful — you can book a session using the “Book a Session” button, or share your email in the contact form and our team will reach out within one business day.'
  if (/(price|cost|fee|how much|payment)/.test(text))
    return 'Individual sessions start at $95, couples counselling at $140, and we offer tailored corporate packages. We also provide sliding-scale options — just ask.'
  if (/(anxiety|stress|depress|panic|overwhelm)/.test(text))
    return "I'm really sorry you're going through that. You're not alone, and support helps. Our therapists specialise in exactly this — would you like help booking a first session?"
  if (/(couple|partner|marriage|relationship)/.test(text))
    return 'Our Couples Counselling helps rebuild trust and communication with proven, compassionate methods. Sessions can be joint or individual — whatever feels right.'
  if (/(hi|hello|hey|good)/.test(text))
    return 'Hello! It’s lovely to meet you. Tell me a little about what’s on your mind and I’ll point you in the right direction.'
  if (/(thank|thanks|cheers)/.test(text))
    return "You're very welcome. Take gentle care of yourself today — we're always here when you need us. 💙"
  return 'Thank you for sharing that. Our team can help you take the next step — would you like to book a session or learn more about our services?'
}

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: 'bot', text: GREETING },
  ])
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Allow other components (e.g. the hero CTA) to open the chat.
  useEffect(() => onOpenChat(() => setOpen(true)), [])

  // Keep the conversation scrolled to the latest message.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  function send() {
    const trimmed = input.trim()
    if (!trimmed) return
    const userMsg: Message = { id: Date.now(), from: 'user', text: trimmed }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setTyping(true)
    // Simulate the assistant "thinking".
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, from: 'bot', text: generateReply(trimmed) },
      ])
    }, 900)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // Respect IME composition (CJK) before submitting on Enter.
    if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-6 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-xl shadow-primary/30"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="glass fixed bottom-24 right-6 z-[70] flex h-[30rem] w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden rounded-[1.75rem] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/30 bg-gradient-to-r from-primary to-accent px-5 py-4 text-primary-foreground">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold">Serene Mind Assistant</div>
                <div className="flex items-center gap-1.5 text-xs text-primary-foreground/80">
                  <span className="h-2 w-2 rounded-full bg-green-300" />
                  Online now
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === 'user'
                        ? 'rounded-br-md bg-primary text-primary-foreground'
                        : 'rounded-bl-md bg-card text-card-foreground shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-card px-4 py-3 shadow-sm">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-2 w-2 rounded-full bg-muted-foreground"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 border-t border-white/30 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-border bg-card/70 px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="button"
                onClick={send}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
