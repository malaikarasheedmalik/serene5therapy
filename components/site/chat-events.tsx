'use client'

// Tiny decoupled event bus so any button (e.g. the hero CTA) can open the
// floating chatbot without prop-drilling shared state through the page.
const OPEN_CHAT_EVENT = 'serene:open-chat'

export function openChat() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))
  }
}

export function onOpenChat(handler: () => void) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(OPEN_CHAT_EVENT, handler)
  return () => window.removeEventListener(OPEN_CHAT_EVENT, handler)
}
