import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import EmptyState from './EmptyState'

export default function ChatArea({ messages, thinking, pdfLoaded, onSuggest }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, thinking])

  const isEmpty = messages.length === 0

  return (
    <div className="flex-1 overflow-y-auto px-5 py-4 min-h-0 flex flex-col">
      {isEmpty ? (
        <EmptyState pdfLoaded={pdfLoaded} onSuggest={onSuggest} />
      ) : (
        <div className="flex flex-col gap-4">
          {messages.map(msg => (
            <MessageBubble key={msg.id} role={msg.role} text={msg.text} />
          ))}
          {thinking && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  )
}
