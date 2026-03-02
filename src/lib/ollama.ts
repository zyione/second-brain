const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
const OLLAMA_MODEL = 'llama3' // We use llama3 or mistral by default depending on the environment

export interface OllamaEnrichmentResult {
  title: string
  summary: string
  cleaned_content: string
  tags: string[]
  todos: { id: string; text: string; completed: boolean }[]
  mood: string
}

export async function checkOllamaHealth(): Promise<boolean> {
  try {
    const res = await fetch(OLLAMA_BASE_URL, { signal: AbortSignal.timeout(2000) })
    return res.ok
  } catch (error) {
    return false
  }
}

export async function generateEnrichment(rawContent: string): Promise<OllamaEnrichmentResult | null> {
  const systemPrompt = `You are a strict JSON-only API. You extract structured data from raw, messy thoughts. You MUST return ONLY a valid JSON object matching the requested schema. No markdown wrapping (like \`\`\`json), no explanatory text, no conversational text. If there are no todos, return an empty array for "todos". If you cannot determine a mood, return "neutral".`

  const userPrompt = `
Analyze the following thought/note:

"${rawContent}"

Provide the output as a valid JSON object with the following exact keys:
{
  "title": "A short, 3-6 word title catching the main topic",
  "summary": "A 1-2 sentence summary of the thought",
  "cleaned_content": "The original thought but proofread, with typos fixed, formatted nicely without losing the original meaning or tone",
  "tags": ["tag1", "tag2"], // 1 to 5 relevant lowercase tags
  "todos": [
    { "id": "generated-uuid-or-timestamp-string", "text": "The actionable task", "completed": false }
  ],
  "mood": "One word describing the tone of the note (e.g., excited, analytical, frustrated, neutral)"
}
`

  try {
    const res = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        prompt: userPrompt,
        system: systemPrompt,
        stream: false,
        format: 'json', // Instruct Ollama to output JSON
      }),
      // Let it run for up to 30 seconds since local models take time
      signal: AbortSignal.timeout(30000)
    })

    if (!res.ok) {
      console.error(`Ollama generation failed with status: ${res.status}`)
      return null
    }

    const { response } = await res.json()
    // Parse the generated text directly (it should be strictly JSON format)
    const data = JSON.parse(response) as OllamaEnrichmentResult
    return data
  } catch (error) {
    console.error('Ollama enrichment failed:', error)
    return null
  }
}
