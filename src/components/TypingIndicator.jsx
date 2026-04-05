export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 msg-fadein">
      <div className="w-7 h-7 rounded-full flex-shrink-0
        bg-bluebg border border-blue text-blue
        flex items-center justify-center text-[11px] font-semibold">
        AI
      </div>
      <div className="px-4 py-3.5 rounded-card rounded-bl-[4px]
        bg-surface border border-border">
        <div className="flex items-center gap-1">
          <span className="dot-1 w-1.5 h-1.5 rounded-full bg-txt3 inline-block" />
          <span className="dot-2 w-1.5 h-1.5 rounded-full bg-txt3 inline-block" />
          <span className="dot-3 w-1.5 h-1.5 rounded-full bg-txt3 inline-block" />
        </div>
      </div>
    </div>
  )
}
