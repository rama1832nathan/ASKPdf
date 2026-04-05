import { useState, useCallback } from 'react'
import { uploadPdf, askQuestion, clearSession } from '../services/api'

export function usePdf() {
  const [convId,    setConvId]    = useState(null)
  const [pdfName,   setPdfName]   = useState(null)
  const [messages,  setMessages]  = useState([])
  const [uploading, setUploading] = useState(false)
  const [progress,  setProgress]  = useState({ label: '', pct: 0 })
  const [thinking,  setThinking]  = useState(false)
  const [error,     setError]     = useState(null)

  const addMsg = useCallback((role, text) => {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), role, text }])
  }, [])

  const upload = useCallback(async (file) => {
    if (file.size > 52428800) { setError('File too large — maximum 50 MB.'); return }
    setError(null)
    setUploading(true)
    setProgress({ label: 'Reading PDF...', pct: 15 })

    try {
      setProgress({ label: 'Splitting into chunks...', pct: 45 })
      const data = await uploadPdf(file)
      setProgress({ label: 'Building search index...', pct: 80 })
      await new Promise(r => setTimeout(r, 400))
      setProgress({ label: 'Done!', pct: 100 })
      await new Promise(r => setTimeout(r, 500))

      if (data.success) {
        setConvId(data.conversationId)
        setPdfName(file.name)
      } else {
        setError(data.message || 'Upload failed.')
      }
    } catch (e) {
      setError(e.message)
    } finally {
      setUploading(false)
      setProgress({ label: '', pct: 0 })
    }
  }, [])

  const ask = useCallback(async (message) => {
    if (!convId || !message.trim()) return
    addMsg('user', message)
    setThinking(true)
    setError(null)

    try {
      const data = await askQuestion(convId, message)
      addMsg('ai', data.reply || 'No response received.')
    } catch (e) {
      addMsg('ai', 'Connection error — please check the server.')
      setError(e.message)
    } finally {
      setThinking(false)
    }
  }, [convId, addMsg])

  const clear = useCallback(async () => {
    if (convId) await clearSession(convId).catch(() => {})
    setConvId(null)
    setPdfName(null)
    setMessages([])
    setError(null)
  }, [convId])

  return {
    convId, pdfName, messages, uploading,
    progress, thinking, error,
    upload, ask, clear,
  }
}
