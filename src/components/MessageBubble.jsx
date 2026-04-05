export default function MessageBubble({ role, text }) {
  const isAi = role === 'ai'

  return (
    <div className={`flex items-end gap-2.5 msg-fadein
      ${isAi ? 'flex-row' : 'flex-row-reverse'}`}>

      <div className={`w-7 h-7 rounded-full flex-shrink-0
        flex items-center justify-center text-[11px] font-semibold
        ${isAi
          ? 'bg-bluebg border border-blue text-blue'
          : 'bg-surface2 border border-border2 text-txt2'
        }`}>
        {isAi ? 'RL' : 'You'}
      </div>

      <div className={`max-w-[78%] px-4 py-3 rounded-card text-[14px]
        leading-relaxed whitespace-pre-wrap break-words
        ${isAi
          ? 'bg-surface border border-border text-txt rounded-bl-[4px]'
          : 'bg-bluebg border border-blue text-txt rounded-br-[4px]'
        }`}>
        {text}
      </div>
    </div>
  )
}
