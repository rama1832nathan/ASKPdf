import { useState, useRef, useEffect } from 'react'
import { IconSend } from './Icons'

export default function ChatInput({ disabled, onSend, prefill, onPrefillUsed }) {
  const [text, setText] = useState('')
  const ref  = useRef(null)

  useEffect(() => {
    if (prefill) {
      setText(prefill)
      onPrefillUsed()
      ref.current?.focus()
    }
  }, [prefill, onPrefillUsed])

  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = 'auto'
      ref.current.style.height =
        Math.min(ref.current.scrollHeight, 120) + 'px'
    }
  }, [text])

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  function submit() {
    const msg = text.trim()
    if (!msg || disabled) return
    onSend(msg)
    setText('')
    if (ref.current) ref.current.style.height = 'auto'
  }

  const canSend = !disabled && text.trim().length > 0

  return (
    <div className="px-5 pb-5 pt-3 border-t border-border flex-shrink-0">
      <div className="flex gap-2.5 items-end">
        <div className={`flex-1 bg-surface border rounded-card px-4 py-3
          transition-colors duration-200
          ${disabled
            ? 'border-border'
            : 'border-border2 focus-within:border-blue'
          }`}>
          <textarea
            ref={ref}
            rows={1}
            value={text}
            disabled={disabled}
            placeholder={
              disabled
                ? 'Upload a PDF first to start chatting...'
                : 'Ask anything about your PDF...'
            }
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKey}
            className="w-full bg-transparent text-txt text-[14px]
              leading-relaxed outline-none placeholder-txt3
              disabled:cursor-not-allowed disabled:opacity-50
              max-h-[120px] block"
          />
        </div>

        <button
          onClick={submit}
          disabled={!canSend}
          className={`w-10 h-10 rounded-btn flex items-center justify-center
            transition-all duration-150 flex-shrink-0
            ${canSend
              ? 'bg-blue hover:opacity-85 active:scale-95 cursor-pointer'
              : 'bg-surface2 cursor-not-allowed'
            }`}>
          <IconSend size={15} />
        </button>
      </div>

      <div className="flex justify-between items-center mt-2 px-0.5">
        <span className="text-[11px] text-txt3">
          Enter to send &nbsp;·&nbsp; Shift+Enter for new line
        </span>
        {text.length > 0 && (
          <span className="text-[11px] text-txt3">
            {text.length} chars
          </span>
        )}
      </div>
    </div>
  )
}
