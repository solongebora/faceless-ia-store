
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { topic } = req.body
  const key = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY
  if(!key) return res.status(500).json({error:'OpenAI key not set'})
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method:'POST', headers:{'Content-Type':'application/json', 'Authorization':`Bearer ${key}`},
    body: JSON.stringify({model:'gpt-4o-mini', messages:[{role:'user', content:`Génère 10 prompts ChatGPT pour créer du contenu Reels sur le sujet: ${topic}`}], max_tokens:400})
  })
  const data = await resp.json()
  return res.json(data)
}
