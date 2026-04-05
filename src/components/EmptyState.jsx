import { IconChat } from './Icons'

const SUGGESTIONS = [
  'Summarize this document',
  'What are the key points?',
  'List the main topics covered',
  'What is this document about?',
]

export default function EmptyState({ pdfLoaded, onSuggest }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center
      gap-3 px-6 py-10 text-center">
      <div className="w-12 h-12 rounded-card bg-surface2 border border-border
        flex items-center justify-center text-txt3 mb-1">
        <IconChat size={22} />
      </div>

      <p className="text-txt2 font-medium text-[15px]">
        {pdfLoaded ? 'Start the conversation' : 'No conversation yet'}
      </p>

      <p className="text-txt3 text-[13px] leading-relaxed max-w-[280px]">
        {pdfLoaded
          ? 'Your PDF is loaded. Ask anything about it below.'
          : 'Upload a PDF above to start asking questions about its content.'
        }
      </p>

      {pdfLoaded && (
        <div className="flex flex-wrap gap-2 justify-center mt-2">
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => onSuggest(s)}
              className="text-[12px] px-3 py-1.5 rounded-full
                border border-border2 bg-surface text-txt2
                hover:border-blue hover:text-blue hover:bg-bluedim
                transition-all duration-150">
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
