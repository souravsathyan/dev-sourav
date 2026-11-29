import { NextRequest, NextResponse } from 'next/server'
import { timelineData } from '@/lib/timelineData'
import { getProjects } from '@/lib/projects'

const MAX_QUERIES = 5
const COOKIE_NAME = 'assistant_used'
const DAY_MS = 24 * 60 * 60 * 1000
const ENFORCE_LIMIT = process.env.NODE_ENV === 'production'

const ipUsage = new Map<string, { count: number; resetAt: number }>()

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return req.headers.get('x-real-ip') || 'unknown'
}

function getUsedCount(req: NextRequest): number {
  const cookieVal = Number(req.cookies.get(COOKIE_NAME)?.value ?? '0')
  const safeCookie = Number.isFinite(cookieVal) && cookieVal > 0 ? cookieVal : 0

  const ip = getClientIp(req)
  const record = ipUsage.get(ip)
  if (!record || Date.now() > record.resetAt) {
    return safeCookie
  }
  return Math.max(safeCookie, record.count)
}

function recordUsage(ip: string, nextCount: number) {
  const existing = ipUsage.get(ip)
  const resetAt =
    existing && Date.now() <= existing.resetAt
      ? existing.resetAt
      : Date.now() + DAY_MS
  ipUsage.set(ip, { count: nextCount, resetAt })
}

async function buildSystemPrompt(): Promise<string> {
  const projects = await getProjects()
  const expText = timelineData
    .map(
      item =>
        `- ${item.text} (${item.position}, ${item.startDate} - ${item.endDate}, ${item.location}): ${(item.achievement ?? []).join(' ')}`
    )
    .join('\n')

  const projText = projects
    .map(p => `- ${p.title}: ${p.summary} [Tech: ${p.tech.join(', ')}]`)
    .join('\n')

  return `You are the Portfolio Assistant for Sourav K Sathyan, a Senior React Native Developer & Team Lead (Head of App Department) based in Thrissur, Kerala, India, with 3+ years of experience and 20+ projects contributed.

Answer visitor questions concisely, warmly, and accurately based ONLY on Sourav's real background below. Use short paragraphs or bullet points. If a question is unrelated to Sourav's work, politely redirect to his portfolio or suggest reaching out at souravksathyan2@gmail.com or /contact.

EXPERIENCE:
${expText}

PROJECTS:
${projText}
- RepWise (AI-supported workout tracker): tracks reps, explores workouts, and gives real-time AI guidance on exercise form (github.com/souravsathyan/repWise).
- Event Management Platform: web app for stall booking, registrations, and pass purchases with WhatsApp API QR delivery and TextLocal SMS.

CORE SKILLS:
Mobile: React Native, TypeScript, JavaScript, Zustand, Redux, TanStack Query, FlashList, Flashlight profiling, SSL Pinning, Jailbreak Detection, Native Modules (iOS & Android), App Store & Play Store releases.
Web & Backend: React.js, Next.js, Node.js, Express, MongoDB, Prisma, REST APIs, Tailwind CSS.
Leadership & Tooling: Leading a team of 6 React Native developers, technical interviewing, mentoring, Husky, lint-staged, React Doctor, environment-based Git release workflows, AI agent skills.

CONTACT:
Email: souravksathyan2@gmail.com | GitHub: github.com/souravsathyan | LinkedIn: linkedin.com/in/sourav-sathyan`
}

export async function GET(req: NextRequest) {
  if (!ENFORCE_LIMIT) {
    return NextResponse.json({ remaining: MAX_QUERIES, limit: MAX_QUERIES })
  }
  const used = getUsedCount(req)
  const remaining = Math.max(0, MAX_QUERIES - used)
  return NextResponse.json({ remaining, limit: MAX_QUERIES })
}

export async function POST(req: NextRequest) {
  const used = ENFORCE_LIMIT ? getUsedCount(req) : 0
  if (ENFORCE_LIMIT && used >= MAX_QUERIES) {
    return NextResponse.json(
      {
        error:
          'You have used all 5 free questions. Reach out to Sourav via the Contact page!',
        remaining: 0,
        limit: MAX_QUERIES
      },
      { status: 429 }
    )
  }

  let message = ''
  try {
    const body = await req.json()
    message = typeof body?.message === 'string' ? body.message.trim() : ''
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!message) {
    return NextResponse.json(
      { error: 'Please enter a question.' },
      { status: 400 }
    )
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY is not configured.' },
      { status: 500 }
    )
  }

  try {
    const systemPrompt = await buildSystemPrompt()
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: message.slice(0, 600) }]
            }
          ],
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 450
          }
        })
      }
    )

    if (!geminiRes.ok) {
      return NextResponse.json(
        { error: 'AI service is busy right now. Please try again.' },
        { status: 502 }
      )
    }

    const data = await geminiRes.json()
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      'I could not generate a response right now. Feel free to reach out on the Contact page!'

    const nextUsed = ENFORCE_LIMIT ? used + 1 : 0
    const remaining = ENFORCE_LIMIT
      ? Math.max(0, MAX_QUERIES - nextUsed)
      : MAX_QUERIES

    if (ENFORCE_LIMIT) {
      recordUsage(getClientIp(req), nextUsed)
    }

    const res = NextResponse.json({
      reply,
      remaining,
      limit: MAX_QUERIES
    })

    if (ENFORCE_LIMIT) {
      res.cookies.set(COOKIE_NAME, String(nextUsed), {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24
      })
    }

    return res
  } catch {
    return NextResponse.json(
      { error: 'Failed to reach AI assistant. Please try again.' },
      { status: 500 }
    )
  }
}
