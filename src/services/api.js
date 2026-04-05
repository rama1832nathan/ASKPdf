const BASE = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api`
  : '/api'

export async function uploadPdf(file) {
  const fd = new FormData()
  fd.append('file', file)
  const res  = await fetch(`${BASE}/pdf/upload`, { method: 'POST', body: fd })
  if (!res.ok) throw new Error(`Server error: ${res.status}`)
  return res.json()
}

export async function askQuestion(conversationId, message) {
  const res = await fetch(`${BASE}/chat`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ conversationId, message }),
  })
  if (!res.ok) throw new Error(`Server error: ${res.status}`)
  return res.json()
}

export async function clearSession(conversationId) {
  await fetch(`${BASE}/pdf/${conversationId}`, { method: 'DELETE' })
}
