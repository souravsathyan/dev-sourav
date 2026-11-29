'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRightIcon, ArrowUpIcon, Cross1Icon } from '@radix-ui/react-icons'
import { cn } from '@/lib/utils'

type Message = {
  role: 'user' | 'assistant'
  text: string
}

type Props = {
  open: boolean
  onClose: () => void
}

const SUGGESTED_PROMPTS = [
  'Tell me about Sourav',
  'Why should you hire Sourav?',
  'Walk me through his experience & key skills'
]

function formatInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className='font-semibold text-[#1f1d1a]'>
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className='italic'>
          {part.slice(1, -1)}
        </em>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className='rounded bg-[#f1eadc] px-1 py-0.5 font-mono text-xs text-[#1f1d1a]'
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n')

  return (
    <div className='space-y-1.5'>
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim()
        if (!line || /^[-*_]{3,}$/.test(line)) {
          return <div key={idx} className='h-1' />
        }
        if (line.startsWith('### ') || line.startsWith('## ')) {
          return (
            <p key={idx} className='pt-1 font-semibold text-[#1f1d1a]'>
              {formatInline(line.replace(/^#{2,3}\s+/, ''))}
            </p>
          )
        }
        if (line.startsWith('* ') || line.startsWith('- ')) {
          return (
            <div key={idx} className='flex gap-2 pl-1'>
              <span className='text-[#e05a47]'>•</span>
              <span>{formatInline(line.slice(2))}</span>
            </div>
          )
        }
        return <p key={idx}>{formatInline(line)}</p>
      })}
    </div>
  )
}

export default function PortfolioAssistant({ open, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [remaining, setRemaining] = useState(5)
  const [errorMsg, setErrorMsg] = useState('')
  const [isDesktop, setIsDesktop] = useState(false)
  const scrollEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const updateMatch = () => setIsDesktop(media.matches)
    updateMatch()
    media.addEventListener('change', updateMatch)
    return () => media.removeEventListener('change', updateMatch)
  }, [])

  useEffect(() => {
    if (!open) return
    fetch('/api/assistant')
      .then(r => r.json())
      .then(data => {
        if (typeof data?.remaining === 'number') setRemaining(data.remaining)
      })
      .catch(() => {})
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const sendQuestion = async (question: string) => {
    const trimmed = question.trim()
    if (!trimmed || isLoading || remaining <= 0) return

    setErrorMsg('')
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: trimmed }])
    setIsLoading(true)

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed })
      })
      const data = await res.json()

      if (typeof data?.remaining === 'number') {
        setRemaining(data.remaining)
      }

      if (!res.ok) {
        setErrorMsg(data?.error || 'Something went wrong.')
      } else {
        setMessages(prev => [...prev, { role: 'assistant', text: data.reply }])
      }
    } catch {
      setErrorMsg('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendQuestion(input)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className='fixed inset-0 z-[80] flex items-end justify-center md:items-stretch md:justify-end'
          role='dialog'
          aria-modal='true'
          aria-label='Portfolio Assistant'
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className='fixed inset-0 bg-black/40 backdrop-blur-[2px]'
          />

          <motion.aside
            initial={isDesktop ? { x: '100%' } : { y: '100%' }}
            animate={isDesktop ? { x: 0 } : { y: 0 }}
            exit={isDesktop ? { x: '100%' } : { y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className='paper-dot-grid relative z-10 flex h-[85vh] w-full flex-col justify-between rounded-t-2xl border-x-2 border-t-2 border-[#1f1d1a] shadow-2xl md:h-full md:w-[440px] md:rounded-none md:border-l-2 md:border-r-0 md:border-t-0'
          >
            {/* Mobile drag handle */}
            <div className='flex justify-center pt-2.5 md:hidden'>
              <div className='h-1.5 w-12 rounded-full bg-[#cfc5b4]' />
            </div>

            {/* Header */}
            <div className='flex items-center justify-between border-b border-dashed border-[#d8cfc0] px-6 py-4'>
              <div className='flex items-center gap-2'>
                <span className='h-2 w-2 rounded-full bg-[#e05a47]' />
                <span className='font-serif text-base font-bold text-[#1f1d1a]'>
                  Portfolio Assistant
                </span>
              </div>
              <button
                type='button'
                onClick={onClose}
                aria-label='Close assistant'
                className='rounded-full border border-[#d8cfc0] bg-[#fffdf8] p-1.5 text-[#1f1d1a] shadow-sm transition-transform hover:scale-105'
              >
                <Cross1Icon className='h-3.5 w-3.5' />
              </button>
            </div>

            {/* Body */}
            <div className='flex-1 overflow-y-auto px-6 py-6'>
              {messages.length === 0 ? (
                <div className='flex h-full flex-col justify-center'>
                  <h2 className='font-serif text-3xl font-bold text-[#1f1d1a]'>
                    How can I help you?
                  </h2>
                  <ul className='mt-6 divide-y divide-dashed divide-[#d8cfc0] border-y border-dashed border-[#d8cfc0]'>
                    {SUGGESTED_PROMPTS.map(prompt => (
                      <li key={prompt}>
                        <button
                          type='button'
                          disabled={remaining <= 0 || isLoading}
                          onClick={() => sendQuestion(prompt)}
                          className='group flex w-full items-center justify-between py-3.5 text-left text-sm font-medium text-[#3b352d] transition-colors hover:text-[#e05a47] disabled:opacity-50'
                        >
                          <span>{prompt}</span>
                          <ArrowRightIcon className='h-4 w-4 text-[#7c7469] transition-transform group-hover:translate-x-1 group-hover:text-[#e05a47]' />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className='space-y-4'>
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        'whitespace-pre-wrap rounded-sm border p-3.5 text-sm leading-relaxed',
                        msg.role === 'user'
                          ? 'ml-8 border-[#e6d594] bg-[#fef3c7] font-medium text-[#1f1d1a]'
                          : 'mr-4 border-[#d8cfc0] bg-[#fffdf8] text-[#3b352d] shadow-sm'
                      )}
                    >
                      {msg.role === 'assistant' ? (
                        <FormattedMessage text={msg.text} />
                      ) : (
                        msg.text
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className='mr-4 rounded-sm border border-[#d8cfc0] bg-[#fffdf8] p-3.5 font-hand text-lg text-[#7c7469]'>
                      Thinking...
                    </div>
                  )}
                  <div ref={scrollEndRef} />
                </div>
              )}

              {errorMsg && (
                <div className='mt-4 rounded-sm border border-[#e05a47] bg-[#fdece8] p-3 text-xs font-medium text-[#9a3412]'>
                  {errorMsg}
                </div>
              )}

              {remaining === 0 && (
                <div className='mt-4 rounded-sm border border-[#d8cfc0] bg-[#fef9c3] p-4 text-center'>
                  <p className='font-hand text-lg font-bold text-[#1f1d1a]'>
                    Used all 5 questions!
                  </p>
                  <Link
                    href='/contact'
                    onClick={onClose}
                    className='mt-2 inline-block rounded-sm border border-[#1f1d1a] bg-[#1f1d1a] px-4 py-1.5 text-xs font-medium text-[#faf6ee]'
                  >
                    Message Sourav Directly →
                  </Link>
                </div>
              )}
            </div>

            {/* Footer Input */}
            <div className='border-t border-dashed border-[#d8cfc0] bg-[#faf6ee]/95 px-6 py-4'>
              <form
                onSubmit={handleSubmit}
                className='flex items-center gap-2 border-b border-[#1f1d1a] pb-2'
              >
                <input
                  type='text'
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder={
                    remaining > 0 ? 'Ask anything...' : 'Query limit reached'
                  }
                  disabled={remaining <= 0 || isLoading}
                  className='flex-1 bg-transparent text-sm text-[#1f1d1a] placeholder:italic placeholder:text-[#7c7469] focus:outline-none disabled:opacity-50'
                />
                <span className='shrink-0 font-mono text-[11px] font-semibold text-[#6b655d]'>
                  {remaining}/5 QUERIES
                </span>
                <button
                  type='submit'
                  disabled={!input.trim() || remaining <= 0 || isLoading}
                  aria-label='Send question'
                  className='flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#1f1d1a] text-[#faf6ee] transition-colors hover:bg-[#e05a47] disabled:bg-[#cfc5b4]'
                >
                  <ArrowUpIcon className='h-4 w-4' />
                </button>
              </form>
              <p className='mt-2 text-center text-[11px] text-[#7c7469]'>
                AI may make mistakes. Verify facts.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
