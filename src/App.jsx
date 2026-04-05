import { useState } from 'react'
import { usePdf } from './hooks/usePdf'
import Header from './components/Header'
import UploadZone from './components/UploadZone'
import ChatArea from './components/ChatArea'
import ChatInput from './components/ChatInput'

export default function App() {
  const {
    convId, pdfName, messages, uploading,
    progress, thinking, error,
    upload, ask, clear,
  } = usePdf()

  const [prefill, setPrefill]   = useState('')
  const [prefillKey, setPrefillKey] = useState(0)

  function handleSuggest(text) {
    ask(text)
  }

  function handlePrefill(text) {
    setPrefill(text)
    setPrefillKey(k => k + 1)
  }

  const pdfLoaded = !!convId

  return (
    <div className="flex flex-col h-screen bg-bg overflow-hidden">
      <div className="flex flex-col w-full max-w-3xl mx-auto h-full">

        <Header pdfLoaded={pdfLoaded} />

        <UploadZone
          uploading={uploading}
          progress={progress}
          pdfName={pdfName}
          error={error}
          onUpload={upload}
          onClear={clear}
        />

        <ChatArea
          messages={messages}
          thinking={thinking}
          pdfLoaded={pdfLoaded}
          onSuggest={handleSuggest}
        />

        <ChatInput
          disabled={!pdfLoaded || thinking}
          onSend={ask}
          prefill={prefill}
          onPrefillUsed={() => setPrefill('')}
          key={prefillKey}
        />

      </div>
    </div>
  )
}
