import { useRef, useState } from 'react'
import { IconUpload, IconPdf, IconX, IconAlert } from './Icons'

export default function UploadZone({ uploading, progress, pdfName, error, onUpload, onClear }) {
  const inputRef  = useRef(null)
  const [drag, setDrag] = useState(false)

  function handleDragOver(e) {
    e.preventDefault()
    setDrag(true)
  }
  function handleDragLeave() { setDrag(false) }
  function handleDrop(e) {
    e.preventDefault()
    setDrag(false)
    const f = e.dataTransfer.files[0]
    if (f && f.name.toLowerCase().endsWith('.pdf')) onUpload(f)
  }
  function handleSelect(e) {
    const f = e.target.files[0]
    if (f) onUpload(f)
    e.target.value = ''
  }

  if (pdfName) {
    return (
      <div className="flex items-center justify-between px-4 py-3 mx-5 mt-4
        bg-surface border border-border rounded-card flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xs bg-redbg border border-red
            flex items-center justify-center text-red flex-shrink-0">
            <IconPdf size={14} />
          </div>
          <div className="min-w-0">
            <p className="text-txt text-[13px] font-medium truncate max-w-[260px]">
              {pdfName}
            </p>
            <p className="text-txt3 text-[11px] mt-0.5">
              Ready to answer questions
            </p>
          </div>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 text-[12px] text-txt2
            px-2.5 py-1.5 rounded-xs border border-transparent
            hover:text-red hover:border-redbg hover:bg-redbg transition-all">
          <IconX size={12} />
          Remove
        </button>
      </div>
    )
  }

  return (
    <div className="px-5 pt-4 flex-shrink-0">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-card p-7 text-center
          cursor-pointer transition-all duration-200
          ${drag
            ? 'border-blue bg-bluedim'
            : 'border-border2 bg-surface hover:border-blue hover:bg-bluedim'
          }`}>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={handleSelect}
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-7 h-7 border-2 border-border2 border-t-blue
              rounded-full animate-spin" />
            <p className="text-txt2 text-[13px]">{progress.label}</p>
            <div className="w-52 h-[3px] bg-surface2 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue rounded-full transition-all duration-500"
                style={{ width: `${progress.pct}%` }}
              />
            </div>
          </div>
        ) : (
          <>
            <div className="w-11 h-11 rounded-btn bg-surface2 border border-border
              flex items-center justify-center text-blue mx-auto mb-3">
              <IconUpload size={20} />
            </div>
            <p className="text-txt font-medium text-[14px] mb-1">
              Drop your PDF here
            </p>
            <p className="text-txt3 text-[12px]">
              or click to browse files
            </p>
            <div className="inline-flex items-center gap-1.5 mt-3
              text-[11px] text-txt3 bg-surface2 border border-border
              px-3 py-1 rounded-full">
              <IconPdf size={11} />
              PDF only &nbsp;·&nbsp; Max 50 MB
            </div>
          </>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 mt-2 px-3 py-2
          bg-redbg border border-red rounded-btn text-red text-[12px]">
          <IconAlert size={13} />
          {error}
        </div>
      )}
    </div>
  )
}
