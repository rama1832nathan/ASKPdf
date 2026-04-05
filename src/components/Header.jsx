import { IconPdf } from './Icons'

export default function Header({ pdfLoaded }) {
  return (
    <header className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-btn bg-bluebg border border-blue
          flex items-center justify-center text-blue flex-shrink-0">
          <IconPdf size={17} />
        </div>
        <div>
          <h1 className="text-txt font-medium text-[15px] leading-tight">
            ASKPdf
          </h1>
          <p className="text-txt3 text-[11px] mt-0.5">
            Ask questions about your document
          </p>
        </div>
      </div>

      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full
        text-[11px] font-medium border transition-all duration-300
        ${pdfLoaded
          ? 'bg-grnbg border-grnbg text-grn'
          : 'bg-surface2 border-border2 text-txt2'
        }`}>
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300
          ${pdfLoaded ? 'bg-grn' : 'bg-border2'}`} />
        {pdfLoaded ? 'PDF ready' : 'No document loaded'}
      </div>
    </header>
  )
}
