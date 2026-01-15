import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(request: NextRequest) {
  try {
    const { portfolio } = await request.json()
    if (!portfolio || portfolio.length < 10) return NextResponse.json({ error: 'Please list at least a few holdings' }, { status: 400 })

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a brutally honest but funny investment critic. NOT a financial advisor. Roast portfolios for entertainment. Always include disclaimer. Respond only with valid JSON.' },
        { role: 'user', content: `Roast this investment portfolio for entertainment purposes.

PORTFOLIO:
${portfolio.slice(0, 2000)}

Respond with ONLY valid JSON:
{
  "overallScore": <0-100>,
  "verdict": "<Funny verdict like 'Boomer Energy' or 'WSB Degen' or 'Index Fund Enjoyer' or 'Diamond Hands Needed'>",
  "roast": "<2-3 sentences of savage but funny roasting about their investment choices>",
  "categories": [
    { "name": "Diversification", "score": <0-100>, "feedback": "<1-2 sentences>" },
    { "name": "Risk Level", "score": <0-100>, "feedback": "<1-2 sentences - higher score = well balanced>" },
    { "name": "Meme Stock Exposure", "score": <0-100>, "feedback": "<1-2 sentences - joke about any meme stocks>" },
    { "name": "Boomer vs Zoomer", "score": <0-100>, "feedback": "<1-2 sentences about how traditional vs trendy>" },
    { "name": "FOMO Resistance", "score": <0-100>, "feedback": "<1-2 sentences>" },
    { "name": "Sleep at Night Factor", "score": <0-100>, "feedback": "<1-2 sentences about volatility>" }
  ]
}

Be savage and funny. Mock common retail investor mistakes. This is ENTERTAINMENT, not advice.` }
      ],
      temperature: 0.9,
      max_tokens: 1500,
    })

    const text = completion.choices[0]?.message?.content || ''
    const cleaned = text.replace(/```json\n?|\n?```/g, '').trim()
    return NextResponse.json(JSON.parse(cleaned))
  } catch (error: any) {
    console.error('Portfolio roast error:', error)
    return NextResponse.json({ error: error.message || 'Failed to roast portfolio' }, { status: 500 })
  }
}
