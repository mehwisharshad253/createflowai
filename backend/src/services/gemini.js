const DEFAULT_MODEL = 'gemini-3.5-flash-lite'
const FALLBACK_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.5-flash',
]

function getApiKey() {
  return process.env.GEMINI_API_KEY?.trim() || ''
}

export function isGeminiConfigured() {
  return Boolean(getApiKey())
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function formatBrandVoiceBlock(brandVoice) {
  if (!brandVoice) return ''
  const parts = []
  if (brandVoice.brandName) parts.push(`Brand / Creator Name: ${brandVoice.brandName}`)
  if (brandVoice.niche) parts.push(`Niche: ${brandVoice.niche}`)
  if (brandVoice.language) parts.push(`Language: ${brandVoice.language}`)
  if (brandVoice.tone) parts.push(`Brand Tone: ${brandVoice.tone}`)
  if (brandVoice.targetAudience) parts.push(`Target Audience: ${brandVoice.targetAudience}`)
  if (brandVoice.ctaStyle) parts.push(`Preferred CTA Style: ${brandVoice.ctaStyle}`)
  if (brandVoice.avoidWords) parts.push(`Words / Clichés to AVOID: ${brandVoice.avoidWords}`)
  if (brandVoice.sampleStyle) parts.push(`Sample of their real voice: "${brandVoice.sampleStyle}"`)

  if (parts.length === 0) return ''
  const langRule = brandVoice.language
    ? `\nCRITICAL LANGUAGE RULE: Write EVERY SINGLE section and field strictly in ${brandVoice.language} (do NOT switch to English for LinkedIn posts, titles, threads, or captions unless "English" or "English + Roman Urdu" is explicitly selected).\n`
    : ''
  return `\nIMPORTANT — Follow this Creator Brand Voice strictly:\n${parts.join('\n')}${langRule}\n`
}

async function callGemini(promptText, { maxOutputTokens = 1400, responseMimeType } = {}) {
  const apiKey = getApiKey()
  const primary = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL
  const candidates = [primary, ...FALLBACK_MODELS.filter((m) => m !== primary)]

  const generationConfig = {
    temperature: 0.8,
    maxOutputTokens,
  }
  if (responseMimeType) generationConfig.responseMimeType = responseMimeType

  let lastError = null

  for (const model of candidates) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`

    for (let attempt = 0; attempt < 2; attempt += 1) {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const text = data?.candidates?.[0]?.content?.parts
          ?.map((p) => p.text)
          .filter(Boolean)
          .join('\n')
          .trim()

        if (!text) {
          throw new Error('Gemini API returned an empty response. Please try again.')
        }
        return text
      }

      const status = response.status
      const errBody = await response.text()
      lastError = { status, message: errBody.slice(0, 220) }

      if (status === 503 || status === 429) {
        console.warn(`[AI] Model ${model} returned ${status} (attempt ${attempt + 1}). Retrying...`)
        if (attempt === 0) {
          await sleep(800)
          continue
        }
        break // try next fallback model
      }

      if (status === 404) {
        console.warn(`[AI] Model ${model} unavailable (404). Trying fallback model...`)
        break
      }

      throw new Error(`Gemini API error (${status}): ${errBody.slice(0, 220)}`)
    }
  }

  if (lastError?.status === 503 || lastError?.status === 429) {
    throw new Error(
      'Gemini AI is temporarily experiencing high demand. Please click Generate again in a few seconds.'
    )
  }

  throw new Error(`Gemini API error (${lastError?.status || 500}): ${lastError?.message || 'Request failed'}`)
}

function buildMockCampaignSections(inputs) {
  const { topic, goal, packType } = inputs
  return {
    titles: [
      `Stop Doing ${topic} Wrong — Here's What Actually Works`,
      `The Simple ${topic} Playbook Nobody Shares`,
      `How I'd Start ${topic} From Scratch Today`,
      `5 Mistakes Killing Your Results With ${topic}`,
      `${topic}: The 10-Minute Strategy That Changes Everything`,
    ],
    thumbnailText: [
      'STOP DOING THIS',
      `${topic.split(' ').slice(0, 2).join(' ').toUpperCase()} SECRET`,
      '10X FASTER',
    ],
    videoScript: `[0:00 - 0:04] HOOK\n"Most people fail at ${topic} because of one tiny mistake — watch this."\n\n[0:04 - 0:22] BODY\nExplain the goal (${goal}) in 3 crisp steps tailored to ${packType}.\n1. Keep your promise clear in the first line.\n2. Show one real example or proof.\n3. Cut every extra word.\n\n[0:22 - 0:45] VALUE DROP\nShare your quick checklist viewers can apply right away.\n\n[0:45 - 0:60] CTA\n"Save this for later and comment 'KIT' if you want the full breakdown!"`,
    instagramCaption: `Ready to level up your ${topic} game? ✨\n\nSave this quick breakdown before your next post:\n→ Start with one clear hook\n→ Deliver real value fast\n→ Always end with one simple CTA\n\nWhat's your biggest challenge with ${topic}? Drop it below! 👇\n\n#CreatorFlowAI #ContentCreator #SocialMediaGrowth #${topic.replace(/[^a-zA-Z0-9]/g, '').slice(0, 18) || 'Marketing'}`,
    xThread: `1/ Everyone talks about ${topic}, but almost nobody explains the simple system behind it.\n\nHere's the exact 4-step breakdown:\n\n2/ Step 1 — Focus on ONE clear outcome (${goal}). Clarity beats cleverness every time.\n\n3/ Step 2 — Hook first, explain second. You have 3 seconds to earn attention.\n\n4/ Step 3 — Turn one strong idea into 5 formats instead of starting from zero.\n\n5/ Save this thread and follow for more practical creator systems.`,
    linkedinPost: `Most people overcomplicate ${topic}.\n\nAfter studying what actually works for ${goal.toLowerCase()}, it comes down to three fundamentals:\n\n• Lead with the audience's real problem\n• Share one concrete takeaway they can test today\n• Stay consistent instead of chasing perfection\n\nWhen you treat content like a repeatable system rather than a daily guessing game, results compound fast.\n\nHow are you approaching ${topic} right now?`,
  }
}

export function formatCampaignOutput(sections) {
  return [
    `=== 5 VIRAL TITLES / HOOKS ===`,
    ...(sections.titles || []).map((t, i) => `${i + 1}. ${t}`),
    '',
    `=== THUMBNAIL TEXT IDEAS ===`,
    ...(sections.thumbnailText || []).map((t) => `• ${t}`),
    '',
    `=== 60s VIDEO SCRIPT ===`,
    sections.videoScript || '',
    '',
    `=== INSTAGRAM CAPTION & HASHTAGS ===`,
    sections.instagramCaption || '',
    '',
    `=== X / TWITTER THREAD ===`,
    sections.xThread || '',
    '',
    `=== LINKEDIN POST ===`,
    sections.linkedinPost || '',
  ].join('\n')
}

function buildMockOutput(type, inputs) {
  if (type === 'campaign') {
    const sections = buildMockCampaignSections(inputs)
    return { output: formatCampaignOutput(sections), sections }
  }

  if (type === 'content') {
    const { topic, contentType, tone, audience, length } = inputs
    return {
      output: [
        `${contentType}: ${topic}`,
        `Tone: ${tone} | Audience: ${audience || 'Content Creators'} | Length: ${length}`,
        '',
        `Hook:`,
        `Most people overthink "${topic}" — here's the simple framework that actually gets results without burning out.`,
        '',
        `Main Takeaways:`,
        `1. Start with clarity: Define the single biggest problem ${audience || 'your audience'} wants solved right now.`,
        `2. Show, don't just tell: Back up your idea with one quick real-world example or personal lesson.`,
        `3. Keep the pacing crisp: Short sentences, clean structure, and zero fluff.`,
        `4. End with action: Ask a specific question or give one 5-minute step readers can try today.`,
        '',
        `Closing CTA:`,
        `Bookmark this post for your next content sprint, and tell me which step you're testing first!`,
        '',
        `---`,
        `Tip: Add GEMINI_API_KEY in backend/.env to switch from demo mode to live Gemini AI generation.`,
      ].join('\n'),
      sections: null,
    }
  }

  if (type === 'script') {
    const { topic, platform, duration, tone, hookStyle } = inputs
    return {
      output: [
        `TITLE: ${topic}`,
        `PLATFORM: ${platform} | DURATION: ${duration} | TONE: ${tone} | HOOK: ${hookStyle}`,
        '',
        `[0:00 - 0:04] HOOK (Visual: tight framing, bold on-screen text)`,
        `"Stop scrolling—here's the truth about ${topic} nobody tells beginners."`,
        '',
        `[0:04 - 0:18] BEAT 1 — Set the Stakes`,
        `Quickly name the common mistake people make when approaching ${topic}, so viewers immediately nod along.`,
        '',
        `[0:18 - 0:40] BEAT 2 — The Core Value`,
        `• Step 1: Simplify your setup so you can publish consistently.`,
        `• Step 2: Focus on the first 3 seconds before polishing the rest.`,
        `• Step 3: Turn every win into a repeatable template.`,
        '',
        `[0:40 - 0:55] BEAT 3 — Quick Proof / Example`,
        `Walk through one before-and-after example showing how fast this works in practice.`,
        '',
        `[0:55 - END] CALL TO ACTION`,
        `"Save this video for later, and comment '${topic.split(' ')[0].toUpperCase() || 'YES'}' if you want the full checklist!"`,
      ].join('\n'),
      sections: null,
    }
  }

  if (type === 'caption') {
    const { topic, platform, tone, includeHashtags, includeEmojis } = inputs
    const sparkle = includeEmojis ? ' ✨' : ''
    const fire = includeEmojis ? ' 🔥' : ''
    const down = includeEmojis ? ' 👇' : ''
    const tagSlug =
      topic.replace(/[^a-zA-Z0-9 ]/g, '').trim().split(/\s+/).slice(0, 2).join('') || 'CreatorLife'

    const lines = [
      `Platform: ${platform} | Tone: ${tone}`,
      '',
      `Option 1 (Story-led):`,
      `Working on ${topic} taught me one thing fast: momentum beats perfection every single time.${sparkle} What's the one goal you're pushing toward this week?${down}`,
      '',
      `Option 2 (Punchy & Bold):`,
      `Less guessing. More creating. ${topic} doesn't have to be complicated when you have the right system.${fire}`,
      '',
      `Option 3 (Save-worthy):`,
      `Future you will thank you for starting ${topic} today. Save this reminder for when motivation dips.${sparkle}`,
    ]

    if (includeHashtags) {
      lines.push(
        '',
        `Hashtags:`,
        `#${tagSlug} #ContentCreator #CreatorFlowAI #${platform.replace(/\s+/g, '')}Tips #SocialMediaGrowth #BuildInPublic`
      )
    }
    return { output: lines.join('\n'), sections: null }
  }

  // repurpose
  const { sourceText, formats, tone } = inputs
  const snippet = sourceText.trim().replace(/\s+/g, ' ').slice(0, 140)
  const selected = formats?.length ? formats : ['X Thread', 'LinkedIn Post', 'Instagram Caption']
  const sections = [`Tone: ${tone} | Formats: ${selected.join(', ')}`, '']

  for (const fmt of selected) {
    if (fmt === 'X Thread') {
      sections.push(
        `=== X / TWITTER THREAD ===`,
        `1/ Here's a quick breakdown you don't want to miss: "${snippet}${sourceText.length > 140 ? '...' : ''}"`,
        `2/ Most people miss the simple takeaway: focus on clarity first, consistency second.`,
        `3/ Action step: Apply this once today and track the difference in engagement.`,
        `4/ Follow for more creator systems & AI workflows.`,
        ''
      )
    } else if (fmt === 'LinkedIn Post') {
      sections.push(
        `=== LINKEDIN POST ===`,
        `I keep coming back to one insight:\n\n"${snippet}${sourceText.length > 140 ? '...' : ''}"\n\nIn a crowded feed, clear thinking always stands out. Turn your best ideas into repeatable frameworks and share what you learn along the way.\n\nHow are you approaching this right now?`,
        ''
      )
    } else if (fmt === 'Instagram Caption') {
      sections.push(
        `=== INSTAGRAM CAPTION ===`,
        `Save this for later! ✨\n${snippet}${sourceText.length > 140 ? '...' : ''}\n\nDrop your thoughts below 👇\n#ContentRepurposing #CreatorTips #CreatorFlowAI`,
        ''
      )
    } else if (fmt === 'YouTube Hook') {
      sections.push(
        `=== YOUTUBE / REELS HOOK ===`,
        `"Here's why everything changes once you understand this: ${snippet.slice(0, 90)}..."`,
        ''
      )
    } else if (fmt === 'Newsletter Snippet') {
      sections.push(
        `=== NEWSLETTER SNIPPET ===`,
        `Subject: A quick idea worth trying today\n\nHey creator,\n\n${snippet}${sourceText.length > 140 ? '...' : ''}\n\nTry testing this in your next post and hit reply to share how it went.\n— CreatorFlow AI`,
        ''
      )
    }
  }

  return { output: sections.join('\n'), sections: null }
}

export function buildPrompt(type, inputs, brandVoice = null) {
  const voiceBlock = formatBrandVoiceBlock(brandVoice)

  if (type === 'campaign') {
    return `You are CreatorFlow AI, a top-tier content strategist and viral copywriter.
${voiceBlock}
Create a complete 1-click multi-platform Campaign Kit for:
Topic / Product: "${inputs.topic}"
Primary Goal: ${inputs.goal}
Pack Type: ${inputs.packType}

Return ONLY valid JSON with this exact schema (no markdown fences, no commentary). EVERY field (including linkedinPost, titles, thumbnailText, videoScript, instagramCaption, and xThread) MUST match the requested language:
{
  "titles": ["5 scroll-stopping titles/hooks"],
  "thumbnailText": ["3 ultra-short 2-4 word punchy thumbnail texts"],
  "videoScript": "A 60-second timestamped video script with [0:00-0:04] HOOK, body beats, and strong CTA",
  "instagramCaption": "Engaging Instagram caption with relevant hashtags",
  "xThread": "Numbered 4-5 tweet X/Twitter thread",
  "linkedinPost": "Clean, high-performing LinkedIn post with short lines and a question at the end (in the exact same Brand Voice language!)"
}`
  }

  if (type === 'content') {
    return `You are CreatorFlow AI, an expert content strategist.
${voiceBlock}
Write a ${inputs.length} ${inputs.contentType} about "${inputs.topic}".
Target audience: ${inputs.audience || 'content creators and founders'}.
Tone: ${inputs.tone}.
Make it engaging, well-structured, ready to publish, with a strong hook and clear call to action. Use clean plain formatting.`
  }

  if (type === 'script') {
    return `You are CreatorFlow AI, an expert viral video scriptwriter.
${voiceBlock}
Write a ${inputs.duration} video script for ${inputs.platform} about "${inputs.topic}".
Tone: ${inputs.tone}.
Hook style: ${inputs.hookStyle}.
Include timestamps, visual cues in brackets, spoken dialogue, and a strong closing CTA. Use clean, readable formatting.`
  }

  if (type === 'caption') {
    return `You are CreatorFlow AI, a social media copywriter.
${voiceBlock}
Write 3 distinct ${inputs.platform} caption options for: "${inputs.topic}".
Tone: ${inputs.tone}.
Include emojis: ${inputs.includeEmojis ? 'Yes' : 'No'}.
Include hashtags: ${inputs.includeHashtags ? 'Yes (6-8 relevant hashtags at the end)' : 'No'}.
Label each option clearly (Option 1, Option 2, Option 3).`
  }

  return `You are CreatorFlow AI, a content repurposing expert.
${voiceBlock}
Repurpose the following source content into these exact formats: ${(inputs.formats || []).join(', ')}.
Tone: ${inputs.tone}.
Separate each format clearly with a header like "=== FORMAT NAME ===".

Source content:
"""
${inputs.sourceText}
"""`
}

function parseCampaignJSON(raw) {
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/, '')
    .trim()

  try {
    const parsed = JSON.parse(cleaned)
    return {
      titles: Array.isArray(parsed.titles) ? parsed.titles.map(String) : [],
      thumbnailText: Array.isArray(parsed.thumbnailText) ? parsed.thumbnailText.map(String) : [],
      videoScript: String(parsed.videoScript || ''),
      instagramCaption: String(parsed.instagramCaption || ''),
      xThread: String(parsed.xThread || ''),
      linkedinPost: String(parsed.linkedinPost || ''),
    }
  } catch {
    return null
  }
}

export async function generateWithAI(type, inputs, brandVoice = null) {
  const promptText = buildPrompt(type, inputs, brandVoice)

  if (!isGeminiConfigured()) {
    const mock = buildMockOutput(type, inputs)
    return {
      output: mock.output,
      sections: mock.sections,
      mode: 'demo',
      prompt: promptText,
    }
  }

  if (type === 'campaign') {
    const raw = await callGemini(promptText, {
      maxOutputTokens: 2400,
      responseMimeType: 'application/json',
    })
    const parsed = parseCampaignJSON(raw)
    if (parsed) {
      return {
        output: formatCampaignOutput(parsed),
        sections: parsed,
        mode: 'gemini',
        prompt: promptText,
      }
    }
    return {
      output: raw,
      sections: null,
      mode: 'gemini',
      prompt: promptText,
    }
  }

  const output = await callGemini(promptText)
  return {
    output,
    sections: null,
    mode: 'gemini',
    prompt: promptText,
  }
}
